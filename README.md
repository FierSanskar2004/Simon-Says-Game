# Simon Says

Simon Says is a browser-based memory game where players repeat an ever-growing sequence of button flashes and sounds. It was built with HTML, CSS, JavaScript, and jQuery.

With each level, the game adds another random button to the sequence. Players must remember and repeat the complete sequence correctly to continue. Pressing a wrong button ends the game and shows the level reached.

Special thanks to [Angela Yu](https://github.com/angelabauer) for her course, which gave me the skills and inspiration to create this project on my own.

## Play

1. Open the deployed GitHub Pages site.
2. Press any key to start.
3. Watch the sequence, then repeat the buttons in the same order.
4. A correct sequence advances the level; a wrong button ends the game.

## Demo

After GitHub Pages is enabled and the workflow runs, the demo is available at:

[https://fiersanskar2004.github.io/Simon-Says-Game/](https://fiersanskar2004.github.io/Simon-Says-Game/src/)

The workflow uploads `src/` and copies `Media/` into `src/Media/`, matching the image, font, and audio paths used by the game.


## Run locally

Serve the repository with a local HTTP server:

```bash
python3 -m http.server 8000 --directory src
```

Then open `http://localhost:8000/`. The local server must include the media files copied into `src/Media` by the Pages workflow.

## Repository structure

```text
Media/
src/
  index.html
  main.js
  style.css
deploy-pages.yml
README.md
```
