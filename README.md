# IN FOCUS · Adil Aameur

[Explore the live portfolio](https://adilaameur451-source.github.io/) · [Download my CV](https://adilaameur451-source.github.io/Adil-Aameur-CV.pdf) · [LinkedIn](https://www.linkedin.com/in/adil-aameur-276632299/)

I built this portfolio as an interactive film. Scroll to move the camera, scrub the portrait and explore my work. Scroll back to revisit a shot, or select **Read instead** for a continuous text layout.

![Opening scene with Adil Aameur and a portrait lit in gold](docs/intro.jpg)

## How it works

- One scroll position drives six chapters and 19 compositions. JavaScript maps it to video time, lighting, perspective and typography.
- A draggable Fibonacci sphere leads into six projects. Each opens a gallery with full-screen previews. Marbell includes a separate walkthrough with playback controls.
- The portrait uses locally generated facial motion. Short keyframe intervals support seeking in both directions.
- The page respects reduced-motion preferences and supports keyboard navigation. Use the arrow keys to step through shots.
- The education chapter presents six cropped credential previews. Original certificate documents and client source code are excluded.

![Project orbit showing six websites](docs/orbit.jpg)

## Selected work

Pharmadev and Marbell showcase storefront design. RecipeHub and Snack Palmier explore discovery and menu navigation. ISTA Roches Noires presents training programmes. SportSense AI visualizes movement in sports footage.

![SportSense AI project presentation](docs/sportsense.jpg)

## Run locally

Clone the repository with Git and start a local server with Python 3.

```sh
git clone https://github.com/adilaameur451-source/adilaameur451-source.github.io.git
cd adilaameur451-source.github.io
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). No dependency installation, build process or API keys are required.

## Source guide

| File | Responsibility |
| --- | --- |
| index.html | Document structure, controls and social preview metadata |
| film.js | Project data, scroll timeline, video seeking, orbit and dialogs |
| film.css | Responsive compositions, CSS 3D transforms, lighting and reading mode |
| assets/, marks/, fonts/ | Project media, technology logos and local typography |
| performance.mp4, tour-scrub.mp4 | Silent H.264 sequences for scroll playback |

The static site runs on GitHub Pages. It uses HTML, CSS, vanilla JavaScript, WebP and native browser video. Project imagery, portrait and credentials are presented for portfolio viewing. Third-party marks belong to their respective owners.
