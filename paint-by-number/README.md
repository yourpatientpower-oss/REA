# A Year of Color

A paint-by-number workbook made for Mommy. It has 240 tap-to-paint pictures, 20 for each month of the year, with holiday themes.

- `dist/A-Year-of-Color.html`: the whole workbook in one file. Open it in any browser.
- `dist/workbook.html`: the same workbook, packaged for publishing as a claude.ai artifact.
- `src/`: the drawing engine, the picture library, the 12 months of pictures and the app.
- `test/`: preview pages and Playwright scripts used to check the pictures.

Rebuild after changing anything in `src/`:

```bash
python3 paint-by-number/build.py
```
