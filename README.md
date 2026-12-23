# RF Online Crafting Guide

A dependency-free crafting and exchange guide that runs as a static site on GitHub Pages.

## Update the guide data

Edit [`data/recipes.json`](./data/recipes.json) to add or change sections, exchange NPCs, and recipes. The page reads this file directly; no rebuild or code change is needed for data-only updates. Set `updatedAt` to the date of your edit.

The supplied screenshots do not show the expanded recipes for Stone Master or Mether, so those NPCs are listed with a note instead of invented recipe details. Replace the note with exchange rows when you have the data. Item icons currently use emoji placeholders; the `icon` values can be changed to other emoji as needed.

## Publish with GitHub Pages

The workflow at [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) deploys the static site after each push to `main` and supports manual runs from the Actions tab. It also enables GitHub Pages for Actions-based deployment on its first run.

1. Push the repository to GitHub on the `main` branch.
2. Open **Actions** and allow the Pages deployment workflow to finish.
3. Find the published URL in the workflow's **Deploy to GitHub Pages** job.

The site uses relative asset paths and does not need a package install, build tool, or server-side runtime.

## Preview locally

Open `index.html` through a local web server (rather than `file://`), so the browser can fetch `data/recipes.json`. For example:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
