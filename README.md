# EYE Q VISION — website

Plain HTML/CSS/JS, no backend or build step required. Open `index.html` in
a browser to preview, or host the whole folder anywhere static (Netlify,
Vercel, GitHub Pages, or your own hosting).

## Structure
```
index.html        Home page
collection.html    Full catalog with search/filter/sort
book.html          Eye-test booking form (sends via WhatsApp)
css/style.css      All styling
js/products.js     Your "database" — product list + shop details
js/main.js         Site behaviour (nav, product cards, image viewer, FAQ, filters)
images/            Photos (currently placeholders — swap these)
```

## How to add/edit products
Open `js/products.js`. Each product is one block in the `PRODUCTS` array:

```js
{
  id: "unique-id",
  brand: "AURORA",
  name: "Halston Round",
  category: "Premium Frames",   // must match one in CATEGORIES
  tag: "PREMIUM FRAMES",        // badge shown on the product image
  price: 6490,
  image: "images/product-1.jpg",
  description: "..."
}
```
Copy a block to add a product, delete one to remove it, or edit values
directly. No restart needed — just refresh the page.

## How to update shop details
Also in `js/products.js`, edit the `SHOP` object: WhatsApp number, phone,
email, address, and hours. These automatically update the footer, the
floating WhatsApp button, and every "Quick inquiry" link.

## Replacing placeholder images
The `images/` folder currently has generated placeholders. Replace each
file (same filename) with a real photo — square (1:1) images work best
for product cards, e.g. 1000x1000px, compressed as .jpg.

## Image viewer (lightbox)
Clicking any product photo opens a full-screen viewer (`openLightbox()`
in `js/main.js`). No extra library needed.

## WhatsApp integration
Every inquiry button builds a `wa.me` link with a pre-filled message —
no API keys or backend required. This works because WhatsApp supports
opening a chat with prefilled text via URL. See `whatsappLinkForProduct()`
and `whatsappLinkGeneral()` in `js/products.js`.

## Booking form
`book.html`'s form has no server — on submit, it opens WhatsApp with the
booking details pre-filled as a message (see `initBookingForm()` in
`js/main.js`). If you later want bookings saved to a database or emailed
automatically, that's the point where you'd add a small backend (e.g. a
serverless function) — happy to help with that when you're ready.

## Going further
- Want a real admin panel to manage products without editing code?
  That's the point where a small database (e.g. Supabase or MongoDB)
  makes sense — the current `PRODUCTS` array maps directly onto that.
- Want this wrapped as an Android app like Auralis? Capacitor can wrap
  this folder directly since it's already plain HTML/CSS/JS.

### NEW FEACTURE ARE ONGOING