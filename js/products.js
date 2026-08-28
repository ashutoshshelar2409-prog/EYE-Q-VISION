// ============================================================
// PRODUCT DATA — this is your "database".
// To add a new product, copy a block below and edit the values.
// To remove one, delete its block.
// image: put a filename that exists in the /images folder.
// ============================================================

// This is the fallback/demo list — shown until (and unless) a Google
// Sheet is connected in js/sheet-sync.js. Feel free to keep editing
// this file directly if you never want to use a spreadsheet.
let PRODUCTS = [
  {
    id: "aurora-halston",
    brand: "AURORA",
    name: "Halston Round",
    category: "Premium Frames",
    tag: "PREMIUM FRAMES",
    price: 6490,
    image: "images/product-1.jpg",
    description: "Fine gold-toned round metal frame with keyhole bridge. Lightweight titanium alloy, adjustable nose pads."
  },
  {
    id: "maisonvue-kyoto",
    brand: "MAISON VUE",
    name: "Kyoto Square",
    category: "Eyeglasses",
    tag: "EYEGLASSES",
    price: 4990,
    image: "images/product-2.jpg",
    description: "Tortoiseshell acetate square frame. Bold, structured silhouette with a warm amber finish."
  },
  {
    id: "northline-atlas",
    brand: "NORTHLINE",
    name: "Atlas Rectangle",
    category: "Eyeglasses",
    tag: "EYEGLASSES",
    price: 3990,
    image: "images/product-3.jpg",
    description: "Classic matte-black rectangular frame. Durable, everyday wear with a slightly wider bridge fit."
  },
  {
    id: "aurora-horizon",
    brand: "AURORA",
    name: "Horizon Aviator",
    category: "Sunglasses",
    tag: "SUNGLASSES",
    price: 7290,
    image: "images/product-4.jpg",
    description: "Polarized aviator sunglasses with gunmetal frame and UV400 protection lenses."
  },
  {
    id: "opticare-flex",
    brand: "OPTICARE",
    name: "Flex Everyday",
    category: "Computer Glasses",
    tag: "COMPUTER GLASSES",
    price: 2990,
    image: "images/product-5.jpg",
    description: "Blue-light filtering lenses in a flexible TR90 frame built for long screen hours."
  },
  {
    id: "luxe-clearview",
    brand: "LUXE",
    name: "Clearview Daily",
    category: "Contact Lenses",
    tag: "CONTACT LENSES",
    price: 1290,
    image: "images/product-6.jpg",
    description: "Daily disposable contact lenses, box of 30. Comfortable all-day hydration."
  },
  {
    id: "northline-mini",
    brand: "NORTHLINE",
    name: "Mini Explorer",
    category: "Kids Collection",
    tag: "KIDS COLLECTION",
    price: 2490,
    image: "images/product-7.jpg",
    description: "Impact-resistant kids' frame in flexible silicone. Fun colourways, sturdy hinges."
  },
  {
    id: "maisonvue-riviera",
    brand: "MAISON VUE",
    name: "Riviera Cat-Eye",
    category: "Premium Frames",
    tag: "PREMIUM FRAMES",
    price: 6990,
    image: "images/product-8.jpg",
    description: "Statement cat-eye acetate frame with subtle gold hardware accents."
  }
];

const CATEGORIES = [
  "All",
  "Eyeglasses",
  "Sunglasses",
  "Contact Lenses",
  "Premium Frames",
  "Computer Glasses",
  "Kids Collection"
];

// Shop details — used across pages
const SHOP = {
  name: "EYE Q VISION",
  tagline: "Precision Vision. Premium Style.",
  city: "Mumbai",
  neighbourhood: "Saki Naka",
  whatsappNumber: "919326571164", // country code + number, no + or spaces
  phoneDisplay: "+91 93265 71164",
  email: "hello@eyeqvision.in",
  address: "Shop No. 6, Sai Shakti HSG, Pipe Line Rd, beside Shimpi Clinic, near Sai Baba Mandir, Pereira Wadi, Saki Naka, Mumbai",
  hours: "Mon – Sat: 10:30 AM – 9:00 PM • Sun: 11:00 AM – 7:00 PM"
};

const LENSES = [
  { id: 'frame-only', name: 'Frame Only', price: '₹0', desc: 'Just the frame, no power lenses.' },
  { id: 'anti-glare', name: 'Zero Computer glasses', price: 'Contact us', desc: 'Standard protection for daily use.' },
  { id: 'blue-cut', name: 'Single Vision lenses', price: 'Contact us', desc: 'Blocks harmful digital screen light.' },
  { id: 'photochromic', name: 'Bifocal lenses', price: 'Contact us', desc: 'Clear indoors, turns dark in sunlight.' },
  { id: 'progressive', name: 'Progressive lenses', price: 'Contact us', desc: 'Multifocal lenses for all distances.' }
];

// ============================================================
// LENS_CATEGORIES — drives the two-step Enquiry popup:
//   1) openLensModal(productId)      -> shows this list of categories
//   2) openLensSubModal(categoryId)  -> shows that category's options
// To add/edit a price or sub-type, just edit the arrays below.
// Categories with a single option (Frame Only, Zero Computer
// Glasses) still open a one-item screen for consistency — remove
// the surrounding options: [ ... ] wrapper only if you'd rather
// they skip straight to WhatsApp.
// ============================================================
const SINGLE_VISION_OPTIONS = [
  { name: "Uncoat Lenses", price: "₹0 (Free)" },
  { name: "Blue Block Essential", price: "₹1,000" },
  { name: "Blue Block Premium", price: "₹1,500" },
  { name: "Blue Block Selfie", price: "₹2,000" },
  { name: "Night Drive Clear Vision", price: "₹2,500" },
  { name: "Blue Block + Photochromatic", price: "₹3,000" }
];

const LENS_CATEGORIES = [
  {
    id: "single-vision",
    name: "Single Vision Lenses",
    from: "From ₹0",
    blurb: "One consistent power lens — for reading, distance, or computer use.",
    options: SINGLE_VISION_OPTIONS
  },
  {
    id: "bifocal",
    name: "Bifocal Lenses",
    from: "From ₹0",
    blurb: "Two powers in one lens. Same coating options as Single Vision.",
    options: SINGLE_VISION_OPTIONS
  },
  {
    id: "progressive",
    name: "Progressive Lenses",
    from: "From ₹2,000",
    blurb: "No visible line — smooth transition for near, intermediate & distance vision.",
    options: [
      { name: "Normal Co-rider, Uncoat", price: "₹2,000" },
      { name: "Normal Co-rider, Uncoat + Photochromatic", price: "₹2,500" },
      { name: "Normal Co-rider, Blue Block", price: "₹3,000" },
      { name: "Wide Co-rider, Blue Block", price: "₹5,000" },
      { name: "Wider Co-rider, Blue Block", price: "₹7,000" }
    ]
  },
  {
    id: "frame-only",
    name: "Frame Only",
    from: "₹0",
    blurb: "Just the frame, no power lenses fitted.",
    options: [
      { name: "Frame Only", price: "₹0" }
    ]
  },
  {
    id: "computer-glasses",
    name: "Zero Computer Glasses",
    from: "Contact us",
    blurb: "Zero-power blue-light protection for screens.",
    options: [
      { name: "Zero Computer Glasses", price: "Contact us" }
    ]
  }
];

function whatsappLinkGeneral() {
  const message = `Hi EYE Q VISION, I would like to know more about your glasses and book an appointment.`;
  return `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function whatsappInquiryLink(product, selectedLens) {
    const imageUrls = Array.isArray(product.images) && product.images.length > 0 ? product.images : [product.image];
    const imgList = imageUrls.map((url, i) => `Angle ${i+1}: ${url}`).join('\n');
    
    const message = `Hi EYE Q VISION, I want to inquire about:
----------------------------
🆔 PRODUCT ID: ${product.id.toUpperCase()}
👓 BRAND: ${product.brand}
✨ MODEL: ${product.name}
💎 LENS TYPE: ${selectedLens.name}
----------------------------
📷 VIEW IMAGES:
${imgList}
----------------------------
Is this available in stock?`;

    return `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(message)}`;
}