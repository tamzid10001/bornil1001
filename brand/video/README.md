# the বর্ণিল-Mini launch film

`bornil-mini-launch-film.mp4`: 84 seconds, 1920 × 1080, 30 frames a second, h.264. it's silent and cut to 120 beats a minute, so every cut lands on a beat of any 120 bpm track you put under it.

`bornil-mini-launch-film-poster.png`: the still for the thumbnail.

## what it says

the film has one idea: the word "home" under a roof. it opens as a promise, comes back as a question under a dashed roof, and ends as the answer. the big line of each shot is in bold.

| time | on screen | drawn |
| --- | --- | --- |
| 0:00 | For the Bangla you speak at **home.** | a roof over "home." |
| 0:04 | **বর্ণিল-Mini (Research Preview)** AI from Bangladesh. | three quick strokes |
| 0:07 | Bangla is the world’s **7th** most spoken language. | a loop round "7th" |
| 0:10 | Yet most AI learns it **second-hand.** | arcs and dots |
| 0:13 | At home, **most of us say:** | a row of village houses |
| 0:16 | **পানি** জল water · **খালা** মাসি aunt · **লবণ** নুন salt · **গোসল** স্নান bath · **দাওয়াত** নেমন্তন্ন invitation · **ভাবি** বৌদি sister-in-law | one word a shot, two seconds each; the small word is struck through |
| 0:28 | Our AI runs on **an ordinary phone,** even offline. | phones |
| 0:31.5 | But does it sound like **home?** | the roof again, dashed |
| 0:34 | We asked it **what you’d ask,** from Eid invitations to the Padma Bridge. | an Eid moon, and the bridge over the river |
| 0:39 | **53%** of its answers sound as if a Bangladeshi wrote them. | a burst round the number |
| 0:43 | The next best phone-sized model we tested: 8%. |  |
| 0:46 | Ours doesn’t get everything right. Not yet. | nothing: two lines on graphite |
| 0:50 | **has a plan.** | the logo in place of the name, over a turning globe |
| 0:53 | To build AI that speaks Bangla **the way you do,** | the same globe, and a pin on Dhaka |
| 0:57 | on a phone **like yours.** | arrows into a phone |
| 0:59.5 | What you ask **stays with you.** | a padlock in the phone |
| 1:02 | **Everyday help,** in everyday Bangla. Edit & translate · Messages · Captions · Facts & homework · Advice & jobs · Chat & ideas · How-to & shopping · Everyday maths · Long-form writing · Recipes | a ring of arrows joining the ten tasks |
| 1:08 | বর্ণিল is building models that **read, write, and reason** |  |
| 1:12 | in Bangla **from the ground up.** | the pixel alphabet, stacking up row by row |
| 1:15 | A first step **home.** | the roof, finished |
| 1:18 | **বর্ণিল-Mini (Research Preview)**\* Launching 21 February 2027 · bornil.io/bornil-mini \* বর্ণিল-Mini (Research Preview) is fine-tuned from Google’s Gemma-4-E2B. | the logo |

## rules it follows

- the name is always বর্ণিল-Mini (Research Preview).
- every figure is from the launch post, `public/bornil-mini.html`. if a figure changes there, change it here.
- the base model is named once, in the small print of the last shot.
- type is Inter Tight and Noto Sans Bengali, in the homepage's weights. colours are ink #2E46D1, paper #F5F4F0 and graphite #18191C.

## changing it

`source/film.html` is the whole film in one page, with its fonts and code inside. the shots are at the end of the file, in order, one block each. open it in chrome to check it, then render it (node, playwright and ffmpeg):

```bash
cd brand/video/source && ./render_par.sh film.html ../bornil-mini-launch-film.mp4 8
```

`8` is how many samples each frame's motion blur uses, and takes about ten minutes on four cores. `2` gives a quick preview.

the fonts are under the SIL open font license, the map is Natural Earth (public domain), and the globe uses d3-geo (ISC). the animation runs on GSAP, under its standard no-charge license.
