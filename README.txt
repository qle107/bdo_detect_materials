BDO Harmony Draught Web App v7 — Built-in Material Library

WHAT CHANGED
- Removed the manual self-learning workflow from the normal icon scan flow.
- Bundled all 50 material icons used by this calculator inside the project.
- Built-in visual descriptors are precomputed in material-library.js.
- No Arsha API fetch is used.
- Icon recognition itself works from local project files.
- Material Library gallery added in Storage.
- Default storage grid changed to 9 columns x 10 rows for the sample storage screenshot.
- Low-confidence or visually ambiguous matches are NEVER auto-applied.
- Similar-looking items show multiple candidates for quick manual confirmation.

WORKFLOW
1. Select storage image.
2. Scan Image (for quantity OCR).
3. Leave grid at 9 x 10 if your storage screenshot has 9 columns and 10 rows.
4. Optional: Preview Grid Only and confirm each preview represents one item slot.
5. Click Recognize & Fill Storage.
6. Confident unique matches auto-fill when Auto apply is enabled.
7. Review AMBIGUOUS / unknown rows before using Apply Matches.

MATERIAL LIBRARY
- 50 calculator materials.
- 50 bundled local WebP icons.
- Browseable under Storage > Built-in Material Icon Library.

LIMITATION
Some BDO items use extremely similar icons (for example several tree saps and blood/reagent bottles).
An image classifier cannot safely distinguish identical/near-identical artwork in every screenshot.
v7 therefore prefers "AMBIGUOUS" over silently importing the wrong material.

OCR NOTE
The existing Scan Image feature still loads Tesseract.js from CDN, so text/quantity OCR needs internet.
The built-in icon reference library itself does not need internet.


V8 ADDITIONS
- New Guide tab with step-by-step usage notes.
- Camera capture inside Storage OCR: Open Camera -> Capture Photo.
- Works best on https:// or localhost.


V8.1 CAMERA FIX
- Does not swallow video.play() errors anymore.
- Waits for loadedmetadata / non-zero video frames.
- Adds camera device selector and Restart Camera.
- Shows active camera label/resolution or actual playback error.


V9 — SCREEN SNIP MODE
- Webcam removed from the main Storage capture workflow.
- Capture Screen opens the browser screen/window picker.
- Freeze Frame captures the current BDO frame.
- Drag a rectangle around Storage like Snipping Tool.
- Use Selected Area creates a PNG crop and sends it directly to OCR/icon recognition.
- Recommended: launch through START_LOCALHOST.bat for screen-capture permissions.


V10 ACCURACY UPDATE
- Grid Calibrator for left/right/top/bottom bounds and icon crop.
- Blank/empty cell guard.
- Global duplicate guard: one material is not auto-assigned to many slots.
- Per-cell quantity OCR button.
- Higher default auto-apply threshold (86%).
- Recommended workflow: Capture -> Snip -> Preview Grid -> Calibrate -> Scan Qty per Cell -> Recognize & Fill.


V11 EXACT GRID CROP
- Automatic storage-grid bound detection is disabled.
- The Snipping selection itself is treated as the exact grid.
- Live 9x10 overlay is drawn while selecting.
- Locked Grid Crop preview shows the overlay again before OCR.
- Preview / per-cell quantity OCR / icon recognition are blocked until a grid-like crop is locked.
- Uploaded images are accepted automatically only if their aspect looks like a grid-only crop.


V12 QUICK SCAN
- Primary workflow reduced to Capture Storage -> drag grid -> Quick Scan Selection.
- Screen frame freezes automatically after choosing the BDO source.
- Material icons are embedded in material-library.js; no runtime fetch.
- Reference descriptors are generated in browser using the exact same JS pipeline as screenshot crops.
- Icon recognition ignores the lower 38%+ of each slot to remove quantity text.
- Shift-tolerant comparison handles small positioning differences.
- Quick Scan recognizes target icons first, then OCRs quantities only for likely target materials.
- Auto-fill threshold defaults to 90%; uncertain items remain review-only.


V15 AUTO-SNAP GRID
- Added periodic slot-border fitting for 9×10 Storage grids.
- Rough crop is refined by detecting repeated vertical/horizontal slot boundaries.
- Grid Fit % badge added.
- Low-fit grids are blocked from confident scanning and can be corrected with Re-select Grid.
- Re-select Grid keeps the frozen frame, so no new screen capture is needed.


V15.1 FINE SNAP
- Refines all 10 vertical boundaries and 11 horizontal boundaries independently.
- Removes v15 outward crop padding that could create a small cumulative overlay drift.
- Piecewise-rectifies all 90 cells into a perfectly uniform 9x10 grid before OCR / icon recognition.
- Fine adjustments are regularized so icon edges cannot easily hijack a grid boundary.
- UI remains intentionally unchanged; this version focuses on grid accuracy only.


V15.2b VISUAL GRID FIX
- Reverted all second-pass repacking from v15.2.
- Uses the exact v15.1 Fine Snap crop/recognition geometry.
- Grid polish is visual only: crisper half-pixel internal lines and stronger outer frame.
- No rows/columns are re-cropped or rescaled by the cosmetic pass.


V15.3 BORDER ANCHOR SNAP
- Expands the coarse auto-crop before fine snapping so outer rows/columns are not lost early.
- Tests adjacent grid phases (± cells) to avoid locking one whole row/column inward.
- Uses stable inner borders to infer the four outer grid edges.
- Does not add a second visual repack/polish pass.


V15.4 NO STRETCH
- Removed per-cell rectification/stretching from auto-snap output.
- Final grid crop preserves original captured pixels and aspect ratio.
- Detected x/y slot borders are stored as normalized geometry.
- Locked Grid preview draws the real detected borders, not a forced equal overlay.
- Icon recognition and quantity OCR use the same real per-slot boundaries.

=== 

V18 - SCREENSHOT LEARNING
=========================
- Live/tooltip streaming learning has been removed from the UI.
- Use + Add Tooltip Screenshots to import one or many BDO tooltip screenshots.
- The app OCRs the item title, matches it against the 50 target-material library, crops the tooltip icon, and stores it as a trusted adaptive reference.
- Clear title matches are learned automatically. Uncertain screenshots are placed in the Screenshot Learning Queue for review.
- Learning Status shows Learned / Needs review / Not learned for all target materials.
- Quick Scan+ remains responsible for Storage grid recognition and quantity OCR.

Recommended workflow:
1) Collect tooltip screenshots for target materials.
2) Click + Add Tooltip Screenshots and select them in batches.
3) Review only the screenshots the OCR could not label confidently.
4) Run Quick Scan+ on the Storage grid.

v18.1 PRETRAINED 50/50
- Includes 50 tooltip screenshot icon references supplied during development.
- No need to re-learn the core 50 target materials.
- Add Tooltip Screenshots is optional and only adds extra user samples.
- Clear Added Learning clears only user-added samples; pretrained references remain.


v18.4: Reference Status audit + build-time pretrained descriptors + stronger dark-fantasy galaxy background.


v18.5: scanner left/right panels keep independent scroll; sticky primary controls; Jump to Grid button; Reference Status collapsed by default.

v20.0 Precision Grid Rebuild
- Independent X/Y scale and X/Y offset controls.
- Precision Detect refines all 10 vertical and 11 horizontal slot borders from local edge evidence.
- Direct line editing on Locked Grid Preview, including outer borders.
- Diagnostic line colors: green strong, gold usable, red weak, cyan manual.
- Recognition engine is intentionally unchanged in this version; validate grid first.


v20.0.1 Hotfix:
- Quick Scan preserves the currently locked precision grid; no auto re-snap/reset.
- Reference Status/Rebuild Preview moved under More tools > Reference Debug.
