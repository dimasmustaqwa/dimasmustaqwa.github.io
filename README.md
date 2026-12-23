# Dimas Mustaqwa — Portfolio

The root page is the About Me landing page. The RF Online crafting guide is published at [`/testing-place/`](./testing-place/).

## Update the guide data

Edit [`testing-place/data/recipes.json`](./testing-place/data/recipes.json) to add or change sections, exchange NPCs, and recipes. The guide reads this file directly; no rebuild or code change is needed for data-only updates. Set `updatedAt` to the date of your edit.

The supplied screenshots do not show the expanded recipes for Stone Master or Mether, so those NPCs are listed with a note instead of invented recipe details. Replace the note with exchange rows when you have the data. Item icons currently use emoji placeholders; the `icon` values can be changed to other emoji as needed.

## Publish with GitHub Pages

The workflow at [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) deploys both the portfolio and guide after each push to `main`, and supports manual runs from the Actions tab. It also enables GitHub Pages for Actions-based deployment on its first run.

1. Push the repository to GitHub on the `main` branch.
2. Open **Actions** and allow the Pages deployment workflow to finish.
3. Visit the root portfolio or the crafting guide at `https://dimasmustaqwa.github.io/testing-place/`.

Both pages use relative assets and do not need a package install, build tool, or server-side runtime.

## Preview locally

Open the repository root through a local web server (rather than `file://`), so the guide can fetch its JSON data. For example:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
