# Yash Bhardwaj: Portfolio

An animated, laptop-first portfolio built with plain HTML, CSS and JavaScript. No frameworks, no build step, no dependencies.

**Live site:** https://YOUR-SITE.antideploy.app  <!-- replace after you deploy -->


## What makes it different

- **Gibberish-to-name landing.** The page opens as a field of characters from unrelated scripts (Devanagari, Japanese, Korean, Cyrillic, Greek, Arabic and more). Every character locks into its real letter at its own moment, the boxes slide in from off-screen, and then the name morphs through English, Hindi, Japanese and Korean.
- **Robot arms build the page.** In the projects, skills and connect sections, four canvas-drawn robot arms carry in metal plates, drive screws, and then do the finishing work: calipers measure the gaps, laser lines align the tiles, a vision scan catches a misplaced one, labels get engraved and the plates get polished.
- **Project infobox.** Hover or tap a tile in the diamond to see its details, with a link to the GitHub repo where one exists.
- **Skills with sideways scroll.** The section pins and your vertical scroll slides the row of skill tiles sideways until the last one shows, then the page continues.
- **Local tech logos** (SVG files), colour-coded by "comfortable" and "still learning".


## Tech

- HTML, CSS (custom properties, `@layer`, `color-mix`, `backdrop-filter`), vanilla JavaScript
- Canvas 2D for the glyph field and the robot-arm system (two-link inverse kinematics, time-based animation)
- No libraries and no build tooling. Scripts are classic scripts, so the site also works when you open `index.html` straight from disk.


## Accessibility and motion

- Honours `prefers-reduced-motion`: with it on, everything shows immediately and a small bar offers a **Play animations** button (or open the page with `?motion=on`).
- Skip link, visible focus states, keyboard-operable project tiles, and Esc to skip animations.
- The real name and all text stay in the DOM while the decode runs, with the animated text hidden from screen readers.


## Credits

Tech logos come from the [Simple Icons](https://simpleicons.org) and [Devicon](https://devicon.dev) projects; logos are trademarks of their respective owners. Fonts: Unbounded, IBM Plex Sans and Noto Sans subsets via Google Fonts.

## Licence

The code is released under the [MIT licence](LICENSE). The photo, name and written content (project descriptions and personal details) are © Yash Bhardwaj and are not covered by the MIT licence.

## Contact

[GitHub](https://github.com/b-yash2909) · [LinkedIn](https://linkedin.com/in/yash-bhardwaj-5b9040320/)
