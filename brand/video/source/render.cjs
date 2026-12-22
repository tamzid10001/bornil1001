// node render.cjs <film.html> stills <outdir> <t1,t2,...>
// node render.cjs <film.html> video <out.mp4> [fps] [from] [to]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
(async () => {
  const [html, mode, out, arg1, arg2, arg3] = process.argv.slice(2);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const errs = [];
  page.on('pageerror', e => errs.push(String(e)));
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  await page.goto('file://' + path.resolve(html));
  const dur = await page.evaluate(() => window.READY);
  const clip = { x: 0, y: 0, width: 1920, height: 1080 };
  if (mode === 'stills') {
    fs.mkdirSync(out, { recursive: true });
    for (const t of arg1.split(',').map(Number)) {
      await page.evaluate(t => FILM.seek(t), t);
      await page.screenshot({ path: path.join(out, `t${t.toFixed(2).padStart(6, '0')}.png`), clip });
    }
    console.log(JSON.stringify({ duration: dur, stills: arg1.split(',').length, errors: errs }));
  } else {
    // mode "video": one sample per frame. mode "film": K samples per frame across a 180-degree shutter, averaged by
    // ffmpeg into motion blur (a sample at the start of each frame, so cuts on frame boundaries stay clean)
    const fps = Number(arg1 || 30), from = Number(arg2 || 0), to = Number(arg3 || dur);
    const K = mode === 'film' ? Number(process.env.K || 2) : 1, shutter = 0.5;   // K samples per frame (env K)
    const n = Math.round((to - from) * fps);
    const vf = (K > 1 ? `tmix=frames=${K},select='eq(mod(n\\,${K})\\,${K - 1})',setpts=N/(${fps}*TB),` : '') + 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p';
    const mute = !!process.env.NOAUDIO;                                          // a picture-only segment, joined later
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps * K), '-c:v', 'png', '-i', '-',
      ...(mute ? ['-map', '0:v'] : ['-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000', '-map', '0:v', '-map', '1:a', '-shortest']),
      '-vf', vf, '-r', String(fps),
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-tune', 'animation', '-profile:v', 'high', '-level', '4.2',
      '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
      ...(mute ? [] : ['-c:a', 'aac', '-b:a', '128k']), '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise(r => ff.on('close', r));
    const t0 = Date.now();
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < K; j++) {
        await page.evaluate(t => FILM.seek(t), from + i / fps + (j * shutter) / (fps * K));
        const buf = await page.screenshot({ clip, type: 'png' });
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      }
      if (i % 300 === 0) process.stderr.write(`frame ${i}/${n} ${((Date.now() - t0) / 1000).toFixed(0)}s\n`);
    }
    ff.stdin.end();
    const code = await done;
    console.log(JSON.stringify({ duration: dur, frames: n, fps, seconds: (Date.now() - t0) / 1000, ffmpeg: code, errors: errs }));
  }
  await browser.close();
})();
