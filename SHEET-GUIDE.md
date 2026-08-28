# Connecting a Google Sheet (so your client can add/remove frames)

This lets your client manage the product list from a spreadsheet —
no code, no login to your files, no risk of breaking the site.

## 1. Create the sheet
Make a new Google Sheet with exactly these headers in row 1:

| id | brand | name | category | tag | price | image | description |
|----|-------|------|----------|-----|-------|-------|-------------|

- **id** — optional, a short unique code like `aurora-halston`. Leave
  blank and it'll auto-generate from the name.
- **brand** — e.g. `AURORA`
- **name** — e.g. `Halston Round`
- **category** — must be one of: `Eyeglasses`, `Sunglasses`,
  `Contact Lenses`, `Premium Frames`, `Computer Glasses`,
  `Kids Collection` (matches the filter chips on the site)
- **tag** — the little badge on the photo, usually same as category
- **price** — numbers only, e.g. `4990` (no ₹ symbol needed)
- **image** — a photo link (see "Adding photos" section below for how
  your client gets one), or a filename in `images/` if you're managing
  photos yourself (e.g. `images/product-1.jpg`)
- **description** — a short line about the product

One row = one product. To remove a product, delete its row. To add
one, add a new row. That's the entire workflow for your client.

## 2. Publish the sheet as CSV
1. In Google Sheets: **File → Share → Publish to web**
2. Under "Link", choose the specific sheet/tab (not "Entire document")
3. Under the format dropdown, choose **Comma-separated values (.csv)**
4. Click **Publish**, confirm, then copy the link it gives you

## 3. Paste the link into the site
Open `js/sheet-sync.js` and paste the link here:

```js
const SHEET_CSV_URL = "PASTE_YOUR_LINK_HERE";
```

Save the file. Refresh the site — products now come from the sheet.

## Adding photos (so you never have to upload them for the client)

The `image` column already accepts **any public photo link**, not just
files from the `images/` folder — so your client can host their own
photos and you never touch them again. Give your client this workflow:

### Easiest option: imgur.com (no account needed)
1. Go to **imgur.com/upload** on their phone or computer
2. Drag in the photo (best as a square crop, e.g. 1000x1000px)
3. Once uploaded, right-click the image → **Copy image address**
   (on phone: tap and hold → Copy Image Address)
4. Paste that link directly into the `image` column in the sheet

That's it — no login, no file management, works immediately.

> Tip: imgur can delete very old/unviewed anonymous uploads after a
> long time. If your client wants long-term permanence, have them
> make a free imgur account before uploading (takes 30 seconds) —
> logged-in uploads don't expire.

### Option: Google Drive (works straight from your desktop)
Since a spreadsheet can only store text/links — never the actual photo
file — you still need to put the photo somewhere online first. If you'd
rather stay inside Google's tools instead of using imgur:

1. Go to **drive.google.com**, drag the photo in from your desktop file manager
2. Right-click it → **Share** → change access to "Anyone with the link"
3. Click **Copy link** and paste that link straight into the sheet's
   `image` column — no editing needed

The site automatically detects a Google Drive link and converts it to
the right format behind the scenes, so you can paste Drive's ordinary
share link exactly as copied.

> Note: Google occasionally rate-limits or shows a scan-warning page for
> heavily-hotlinked Drive images under high traffic. For a small shop
> catalog this is very unlikely to matter, but imgur tends to be a hair
> more reliable for this specific use if you ever notice a photo not
> loading.

### What happens if a link is broken
The site already shows a neutral placeholder image instead of a broken
icon (built into `main.js`), so a bad link never looks like an error to
site visitors — just a missing photo.

- Changes in the sheet can take a few minutes to show on the site
  (Google's caching), and visitors need to refresh the page to see updates.
- If the link is ever wrong, unpublished, or the sheet is offline, the
  site automatically falls back to the built-in product list in
  `products.js` — it will never show a broken or empty page.
- If your client uploads their own photo links (imgur/Drive), you
  never need to touch the `images/` folder again — the sheet is the
  full workflow, photos included.
- Anyone with the published link can view the raw product data (not
  edit it) — fine for a product catalog, but don't put anything
  sensitive in the sheet.
