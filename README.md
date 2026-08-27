# BDO Detect Materials

Detect **item names and quantities** from a Black Desert Online storage/inventory screenshot
(a 9×10 slot grid), and cross-check names against the online BDO item database.

The project is a browser app (**BDO Harmony**) plus a set of Python experiments used to
investigate and improve detection accuracy.

## What it does

Given a storage grid screenshot (e.g. `img.png`):

1. **Grid detection** — a projection-profile detector finds the real slot separators (the
   dark gaps between cells) and locks a clean uniform grid. This replaced an edge-fit
   snapper that drifted ~10px and pulled the previous row's number into every cell.
2. **Quantity OCR** — per cell, the white quantity number is located dynamically (drift-proof),
   pre-processed, and read with Tesseract.js across several voting variants. `303.5K`-style
   suffixes are parsed to integers. **~94%** on the low-res sample; near-perfect on full-res.
3. **Icon / name matching** — each slot's icon is matched against a reference library.
   Confident matches are named; anything ambiguous is reported as `?` (never a guess).

## Run the app

```bash
node server.js          # serves http://localhost:8765/index.html
# or double-click START_LOCALHOST.bat on Windows
```

Open the **Scan** tab → *Select Grid Image* → the grid auto-locks → *Quick Scan+*.

## Key files

| File | Purpose |
|------|---------|
| `index.html`, `style.css`, `app.js` | The BDO Harmony web app (grid detect, OCR, matching, UI) |
| `data.js`, `material-library.js`, `pretrained-*.js` | Recipe data + built-in reference icon library |
| `server.js` | Tiny static file server |
| `img.png` | Sample storage screenshot (466×519) |

## Python tooling (`*.py`)

Experiments used to diagnose and improve accuracy against the BDO icon database:

- `grid_detect.py`, `grid_overlay.py` — projection-profile grid detection (ported into `app.js`)
- `match_classical.py` — OpenCV / imagehash structural+color matching
- `clip_match.py`, `selftest.py` — CLIP embedding **RAG** retrieval over icon set
- `fg_match.py`, `improved.py`, `match2.py` — foreground-normalized structural matching
- `bench.py` — controlled self-ID benchmark of matchers
- `final_export.py` → `detection_export.csv` — amounts + confidence-gated names

`dbcache/icons/` holds 2187 alchemy/cooking material icons scraped from the BDO database
(`dbcache/mats_low.json` = id→name manifest).

## Findings on name matching

Icon-image matching (classical CV **and** CLIP) can name items only when the reference icons
come from the **same rendering source** as the screenshot. The web-DB icons (bdocodex) do not
pixel-match the in-game slot rendering, and at ~52px many icons are indistinguishable — so
reliable arbitrary-item naming needs **screenshot-trained references** or **higher-resolution
captures**. Quantities, by contrast, are read reliably.

## Requirements

- Node.js (for the server)
- Python 3 with `numpy pillow` (+ `opencv-python-headless imagehash` and `torch open_clip_torch`
  for the matching experiments)
- Internet for Tesseract.js (loaded from CDN by the app)
