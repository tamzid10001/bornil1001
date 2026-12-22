# বর্ণিল brand kit

the logo files and the brand identity book. everything here is drawn from the logo in `components/os/logo.tsx` and from the identity the website already uses (`public/index.html`, `public/manifesto.html`).

**version 1.1 (december 2026):** the mark's slanted line is now an upright stem. the stem stands at x 18.5–27.5 in the mark's 72 × 66 drawing, and the top bar and the matra keep their full width, so the matra reaches out to the left of the box. every file here, the favicon and the app icon were rebuilt from that drawing. the wordmark is unchanged.

## the book

`bornil-brand-identity.pdf`: 21 pages, A4 landscape. it covers the idea, the logo, construction, the mark, versions, colour of the logo, space and size, misuse, colour, greys, states and dark, contrast and print, type, setting type, the rule, layout and motion, voice, the name, in use, and files.

## which file, quickly

| where it's going | folder |
| --- | --- |
| a website or an app | `logo/svg` |
| a document, slides or chat | `logo/png` |
| somewhere that won't take transparency | `logo/jpg` |
| a printer or sign maker | `logo/ai/print-cmyk` |
| illustrator, for screens | `logo/ai/screen-rgb` |

## what's in each folder

- **logo/svg** (12 files): the master drawings.
  - `bornil-logo`, `bornil-mark` and `bornil-wordmark`, each in graphite (#18191C) and in `-white` and `-black`.
  - `bornil-app-icon` and `bornil-app-icon-rounded`: the white mark on ink, #2E46D1.
  - `bornil-favicon`: the 32-pixel drawing for small sizes.
- **logo/png** (27 files): transparent, cropped tight to the drawing.
  - logo and wordmark, 512, 1024 and 2048 px wide; mark, 256, 512 and 1024 px wide. each comes in graphite and in white.
  - app icon at 180, 192, 512 and 1024 (square and opaque), and rounded at 512 and 1024.
  - favicon at 16, 32 and 48.
- **logo/jpg** (13 files): on paper (#F5F4F0), on white or on graphite, with clear space of half the logo's height on every side.
  - logo, 1200 and 2400 px wide; mark, 1024 and 2048 px square; app icon, 1024.
  - sRGB tagged, 300 dpi.
- **logo/ai/print-cmyk** and **logo/ai/screen-rgb** (11 files each):
  - logo, mark and wordmark in graphite, white and black, plus the app icon, square and rounded.
  - one artboard each, sized in points to the drawing.

## victory day

`victory-day/` holds the logo for 16 december, in the colours of the flag: bottle green, with one red disc across the mark and the name. the shapes are unchanged. its README lists the files.

## facebook

`social/` holds the Page's profile picture and cover.

- **profile picture:** `bornil-facebook-profile-2048.png` (or `-1024`, `.jpg`, `.svg`). the white mark on ink, #2E46D1, centred. facebook shows it as a circle, and the mark stays well inside it.
- **cover:** `bornil-facebook-cover-1640x924.png`. the mark in graphite on paper, centred, standing on the bangla alphabet: the 11 vowels and 39 consonants as taught in bangladesh, drawn as pixels in the rule colour along the bottom. every edge of the mark is upright or level, so it lands exactly on the pixel grid.

the website's link preview, `public/bornil-og.png` (1640 × 859), is the same cover reframed so link crops keep every letter.

for the cover:

- **upload the png as it is,** from a desktop browser. it's lossless and about 9 KB, and facebook re-encodes every cover once, so this gives it a perfect source. the jpg beside it (quality 95, no chroma subsampling) is only for tools that refuse png.
- **position it.** if facebook's desktop editor shows a band rather than the whole image, drag the image down a little (5–13 px). the band then ends between the first and second rows of letters.
- **check a phone.** after publishing, open the Page in the facebook app as a visitor. the profile picture sits at the lower left. on most phones it stays well clear of the mark, but on phones that crop the cover more tightly it comes within a few pixels of the mark's lower-left corner.

## launch film

`video/` holds the বর্ণিল-Mini launch film: `bornil-mini-launch-film.mp4`, 84 seconds, 1080p, silent and cut to 120 beats a minute, with a poster for the thumbnail. its README has the script with times, and how to change the film and render it again.

## colour

| | hex | rgb | cmyk, ISO Coated v2 | pantone, nearest |
| --- | --- | --- | --- | --- |
| paper | #F5F4F0 | 245 244 240 | C5 M4 Y6 K0 | (the stock) |
| graphite | #18191C | 24 25 28 | C81 M70 Y60 K80 | Neutral Black C |
| ink | #2E46D1 | 46 70 209 | C88 M74 Y0 K0 | 2728 C |

the greys, the product's state colours and the dark theme are in the book, on pages 12 and 13.

## before printing

- **the blue:** ink is outside what four-colour print can reach. C88 M74 Y0 K0 is the closest mix, still ΔE00 7.7 from the screen colour. where the blue matters, use PANTONE 2728 C.
- **pantone:** both pantone references are nearest matches by calculation. check them against a printed pantone guide before a print run.
- **small or one-colour print:** use the black versions, 100K. that covers one-colour jobs and the logo under 10 mm tall.

## how these were made

- the svg paths are the logo's own, from `components/os/logo.tsx` (with the straightened mark of version 1.1). the favicon drawing is the same mark on the 32-pixel grid, in `public/favicon.svg`.
- png and jpg files were rendered from those svgs in chromium.
- the ai files were written from the same paths.
- cmyk values were converted through ISO Coated v2 (FOGRA39), relative colorimetric with black point compensation. the exception is ink, whose mix was chosen as the closest match measured through that profile.
- the .ai files are PDF-compatible illustrator files: vector paths with no illustrator-only data such as layers or swatches. they open in any PDF reader, and they should open in illustrator as editable paths.
