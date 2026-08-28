// ============================================================
// SHEET-SYNC.JS — Multi-Angle & ID System Version
// ============================================================

const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRmfR09OqfI84vNW8_CScTFBIZXn4dVIuEHKaHLBTO6roIOKEWR4PWZK0JPh_51cB1qNeFsVzEhQLk-/pub?gid=0&single=true&output=csv";

function parseCsv(text) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ',') {
      row.push(field); field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (!(row.length === 1 && row[0] === '')) rows.push(row);
      row = [];
    } else {
      field += c;
    }
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows;
}

function driveFileId(url) {
  if (!url) return null;
  const m = url.match(/drive\.google\.com\/file\/d\/([^/]+)/)
    || url.match(/drive\.google\.com\/open\?id=([^&]+)/)
    || url.match(/[?&]id=([^&]+)/);
  return m ? m[1] : null;
}

function resolveImageUrls(rawUrl) {
  const id = driveFileId(rawUrl);
  if (id) {
    return {
      image: `https://drive.google.com/thumbnail?id=${id}&sz=w1000`,
      imageFallback: `https://drive.google.com/uc?export=view&id=${id}`
    };
  }
  return { image: rawUrl || 'images/hero-glasses.png', imageFallback: '' };
}

function csvRowsToProducts(rows) {
  if (rows.length < 2) return [];

  // normalize: lowercase + strip everything except letters/digits
  // so "Image 1", "image_1", "IMAGE-1" all become "image1"
  const norm = (s) => s.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  const headers = rows[0].map(norm);
  const col = (name) => headers.indexOf(norm(name));

  return rows.slice(1)
    .filter(r => r.some(cell => cell.trim() !== ''))
    .map(r => {
      const name = (r[col('name')] || '').trim();
      const rawPrice = (r[col('price')] || '0').replace(/[^\d.]/g, '');

      const rawUrls = [
        r[col('image1')],
        r[col('image2')],
        r[col('image3')]
      ].filter(u => u && u.trim() !== "");

      const resolvedList = rawUrls.map(url => resolveImageUrls(url.trim()));

      return {
        id: (r[col('id')] || name).trim().toLowerCase().replace(/\s+/g, '-'),
        brand: (r[col('brand')] || '').trim(),
        name: name,
        category: (r[col('category')] || '').trim(),
        tag: (r[col('tag')] || r[col('category')] || '').trim().toUpperCase(),
        price: parseFloat(rawPrice) || 0,
        image: resolvedList[0]?.image || 'images/hero-glasses.png',
        imageFallback: resolvedList[0]?.imageFallback || '',
        images: resolvedList.map(res => res.image),
        description: (r[col('description')] || '').trim()
      };
    })
    .filter(p => p.name);
}

async function loadProductsFromSheet(url) {
  const cacheBustUrl = url + (url.includes('?') ? '&' : '?') + '_=' + Date.now();
  const res = await fetch(cacheBustUrl, { cache: 'no-store' });
  if (!res.ok) throw new Error('Sheet fetch failed');
  const text = await res.text();
  return csvRowsToProducts(parseCsv(text));
}

async function initProducts() {
  if (!SHEET_CSV_URL) return PRODUCTS;
  try {
    const fetched = await loadProductsFromSheet(SHEET_CSV_URL);
    if (fetched.length > 0) {
      PRODUCTS = fetched;
    }
  } catch (err) {
    console.warn('Could not load Google Sheet, using products.js backup.', err);
  }
  return PRODUCTS;
}

const productsReady = initProducts();