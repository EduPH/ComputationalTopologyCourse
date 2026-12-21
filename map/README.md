# Course map

**Live:** <https://eduph.github.io/ComputationalTopologyCourse/map/>

An interactive 3D map of the course. Each topic page is a node, coloured by area and sized by level. Arrows point from prerequisites to the topics that need them; faint lines join related pages. You can:

- drag to rotate, scroll to zoom, and click a topic to focus on it and see its summary, prerequisites and what it leads to;
- open the full page in the site's reading view from the side panel;
- pick a **reading path** to light up its route through the map;
- search for a topic or a paper;
- switch on **Weekly papers** to attach each paper from the [literature updates](../literature/README.md) to the topics it builds on.

Deep links work too: `map/#course%2Fmapper.md` opens the map focused on Mapper.

## How it stays up to date

There is no build step. The page reads the repository's Markdown files every time it loads:

| What | Where it comes from |
|---|---|
| Topics | the table in [`course/README.md`](../course/README.md) |
| Area, level, status | the `Area`, `Level` and `Status` lines at the top of each page |
| Prerequisite arrows | the `Prerequisites` line of each page |
| Related links | the `Related pages` section of each page |
| Summary in the side panel | the first paragraph of `Summary` |
| Reading paths | `Suggested reading paths` in `course/README.md` |
| Papers | the weeks listed in [`literature/README.md`](../literature/README.md), using each paper's `Course link` line |

So to add a topic, write the page from the [template](../_templates/topic-page.md) and add it to the table in `course/README.md`. Areas are `foundations`, `persistence`, `data`, `learning` and `frontier`; to add a new one, add it to `AREAS` at the top of [`map.js`](map.js).

## The reading view

The rest of the website works the same way. `index.html` at the repository root loads [`site/reader.js`](../site/reader.js), which fetches a Markdown file, renders it (text, math with KaTeX, code, Mermaid diagrams) and keeps links inside the site. `?p=course/mapper.md` shows that page; with no parameter it shows the root `README.md`. The look is defined in [`site/style.css`](../site/style.css): fonts, colours, spacing and the light and dark themes are all variables at the top of that file. The Markdown files are not changed, so they still read normally on GitHub.

## Publishing with GitHub Pages

1. In the repository on GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. After a minute the map is live at `https://<user>.github.io/<repository>/map/`. The site root redirects there.

The empty `.nojekyll` file at the repository root is required: it tells GitHub Pages to serve the Markdown files as they are, so the map can read them.

## Running it locally

Browsers block reading local files, so serve the repository over HTTP:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000/map/>. (If the page is opened directly as a file, it falls back to reading the files from GitHub.)

## Credits

3D rendering by [3d-force-graph](https://github.com/vasturiano/3d-force-graph) (MIT licence), included in `vendor/` so the map works without a CDN.
