# AnhEcdotes

Bùi Quang Anh’s portfolio brings together photography, engineering projects, and community work. The site uses HTML, CSS, and vanilla JavaScript.

| Chapter | Page | Content |
| --- | --- | --- |
| Prelude | [index.html](index.html) | Introduction, film, and chapter previews |
| Kinetic | [engineering.html](engineering.html) | Engineering projects and demos |
| Elysian | [gallery.html](gallery.html) | Conceptual photography and other work |
| Sentient | [volunteer.html](volunteer.html) | Community projects |

## Run locally

From the repository root, start a local server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). No build step or package install is required.

## Edit the site

- [Styles](assets/css/) — `prelude.css` provides the shared design and homepage layout. `style.css` adds layouts for the three chapters.
- [Scripts](assets/js/) — `script.js` handles navigation across all pages. `prelude.js` controls the introduction player.
- [Photos](assets/images/) — Add photos to the relevant chapter folder. The [gallery](assets/images/gallery/) groups photos by series.
- [Videos](assets/videos/) — `introduction.mp4` plays on Prelude. Kinetic uses the numbered clips.

To add a photo, update the corresponding HTML page with a path such as `assets/images/gallery/love/10.JPG`. In CSS, use `../images/gallery/love/10.JPG` because paths resolve from the stylesheet. Match filename capitalization exactly.

## Deploy

Serve the repository root as a static site. For Vercel, use the **Other** preset, leave the build command empty, and serve the root directory. Before merging, check the chapter links, mobile menu, and video playback in the preview.
