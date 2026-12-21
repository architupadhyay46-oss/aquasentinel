# AquaSentinel

An eight-page static site for the Think Tank 2026 mechanical drainage concept.

Open [index.html](index.html) directly or run `python -m http.server 8000 --bind 127.0.0.1` from the repository and open http://127.0.0.1:8000/. No build or external resources are required.

## Pages

The homepage links to the problem, solution, interactive demo, warning guide, audiences, business model and pilot enquiry. Each HTML file can be opened directly. Shared styling and behaviour live in styles.css and app.js.

The demo uses illustrative thresholds of 40% for amber and 72% for red. It has no sensor connection. The pilot form downloads a local text draft. It collects no submissions and has no email destination.

## Hosting

For GitHub Pages, use Settings → Pages → Deploy from a branch and select main and /(root). All site links are relative to support project URLs. Check repository visibility and hosting eligibility before enabling publication.

## Browser tests

With Python and Chrome installed, run `python -m pip install playwright` followed by `python tests/site.py`. The checks cover five viewport sizes, local links, menu behaviour, threshold transitions and draft downloads.
