# Portfolio (plain HTML, CSS and JavaScript, no build step)

## Run it
1. Open this folder in VS Code.
2. Install the "Live Server" extension, right-click `index.html`, choose "Open with Live Server".
   Or in a terminal inside the folder: `python -m http.server 8000` (then open http://localhost:8000)
   or `npx serve`.

## Files
- `index.html`: home page with the three views (Games, XR and simulation, Software). Project cards are written here.
- `project.html`: one template for every project detail page (`project.html?id=soulslike`).
- `css/style.css`: all colors and layout. Each view has its own color block (`body[data-view="games"]`, ...).
- `js/main.js`: tab switching, fade, frame-data bar, VR headset drawing.
- `js/projects.js`: texts for the detail pages. Edit them here.
- `js/project.js`: builds a detail page from `projects.js`.
- `js/media.js`: finds each project's video or image and shows it (thumbnail and detail page).

## Adding your media
Name every file after the project id: tadreex-lobby, chemical-spill, first-aid, tour-360, endoscopy-simulator, risk-hunt, behavior-cloning, soulslike, heroknight, witch-and-craft, smart-sport, worms, production-plus, cablepro, freelance.
- Video: `assets/Videos/<id>.mp4` (under about 15 seconds). The card thumbnail is the video's cover frame, and it plays when you hover over it. No separate thumbnail is needed.
- No video? Put an image at `assets/images/<id>.jpg` (or .png or .webp). It is used for the thumbnail and for the detail page.
- If a project has neither, the card shows no thumbnail and the detail page tells you which file names it expects.

## Publish
Upload the folder contents to a GitHub repo (for example `ibrahimlazrak.github.io`) and turn on GitHub Pages.
