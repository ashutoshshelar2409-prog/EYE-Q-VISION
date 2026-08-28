// ============================================================
// Shared site behaviour: mobile nav, product cards, lens modal,
// lightbox, FAQ accordion, favourites, and collection filters.
// ============================================================

const WHATSAPP_ICON = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0 0 12.04 2zm5.8 14.14c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.56-1.17-2.97 0-1.42.74-2.11 1-2.4.26-.29.56-.36.75-.36h.54c.17 0 .4-.03.63.48.24.55.8 1.9.87 2.04.07.14.11.3.02.49-.09.19-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.57.16.28.72 1.19 1.55 1.93 1.07.95 1.97 1.25 2.25 1.39.28.14.44.12.6-.07.16-.19.68-.79.87-1.06.18-.27.36-.22.6-.13.24.09 1.55.73 1.82.87.27.14.45.2.51.32.07.12.07.68-.17 1.36z"/></svg>`;

function whatsappIconSvg() { return WHATSAPP_ICON; }

// ---- Header / mobile nav ----
function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!toggle || !mobileNav) return;

  function setOpen(open) {
    mobileNav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '✕' : '☰';
  }

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!mobileNav.classList.contains('open'));
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (mobileNav.classList.contains('open') && !mobileNav.contains(e.target) && e.target !== toggle) {
      setOpen(false);
    }
  });
}

// ---- Scroll Effects & Back to Top ----
function initScrollEffects() {
  const header = document.querySelector('.site-header');
  let backBtn = document.getElementById('back-to-top');
  if (!backBtn) {
    backBtn = document.createElement('button');
    backBtn.id = 'back-to-top';
    backBtn.className = 'back-to-top';
    backBtn.setAttribute('aria-label', 'Back to top');
    backBtn.textContent = '↑';
    backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(backBtn);
  }

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 8;
    header?.classList.toggle('scrolled', scrolled);
    backBtn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
}

function renderFloatingWhatsapp() {
  const el = document.getElementById('wa-float');
  if (!el) return;
  el.href = whatsappLinkGeneral();
  el.innerHTML = whatsappIconSvg();
}

function handleImageError(img) {
  const fallback = img.dataset.fallback;
  if (fallback && !img.dataset.triedFallback) {
    img.dataset.triedFallback = '1';
    img.src = fallback;
  } else {
    img.src = 'images/hero-glasses.png';
  }
}

// ============================================================
// Favourites — stored in this browser only (localStorage), no
// account or backend needed. A customer taps the heart on any
// product card to save it; the header heart shows how many are
// saved and links to the filtered "Favourites" view.
// ============================================================
const FAVORITES_KEY = 'eyeqvision_favorites';

function getFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function isFavorite(productId) {
  return getFavorites().includes(productId);
}

function toggleFavorite(productId) {
  let favs = getFavorites();
  const nowFavorite = !favs.includes(productId);
  favs = nowFavorite ? [...favs, productId] : favs.filter(id => id !== productId);
  try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs)); } catch (e) { /* storage unavailable, ignore */ }
  updateFavoritesBadge();
  return nowFavorite;
}

function updateFavoritesBadge() {
  const badge = document.getElementById('fav-count');
  if (!badge) return;
  const count = getFavorites().length;
  badge.textContent = String(count);
  badge.style.display = count > 0 ? 'flex' : 'none';
}

function handleFavoriteClick(btnEl, productId) {
  const nowFavorite = toggleFavorite(productId);
  btnEl.classList.toggle('active', nowFavorite);
  btnEl.setAttribute('aria-pressed', String(nowFavorite));
  // If the collection page's filters are active (e.g. viewing "Favourites"),
  // refresh the grid so an unfavourited item disappears immediately.
  if (typeof window.__refreshCollectionGrid === 'function') {
    window.__refreshCollectionGrid();
  }
}

// ---- Product Card (Refined "Crispy" Design) ----
function productCardHtml(product) {
  const gallery = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : [product.image];

  const dots = gallery.length > 1
    ? `<div class="product-dots">
        ${gallery.map((img, i) => `<span class="product-dot ${i === 0 ? 'active' : ''}" data-idx="${i}"></span>`).join('')}
       </div>`
    : '';

  const favActive = isFavorite(product.id);

  return `
    <div class="product-card reveal">
      <div class="product-image-wrap" data-images='${JSON.stringify(gallery)}' data-active="0" data-caption="${product.name} — ${product.brand}">
        <span class="product-tag">${product.tag}</span>
        <button
          class="product-fav-btn ${favActive ? 'active' : ''}"
          aria-label="${favActive ? 'Remove from favourites' : 'Add to favourites'}"
          aria-pressed="${favActive}"
          onclick="event.stopPropagation(); handleFavoriteClick(this, '${product.id}')"
        >
          <svg viewBox="0 0 24 24"><path d="M12 21s-6.9-4.35-9.4-8.28C.9 10.03 1.4 6.5 4.2 4.75c2.15-1.34 4.9-.9 6.4 1.1l.4.5c.5.66 1.6.66 2.1 0l.4-.5c1.5-2 4.25-2.44 6.4-1.1 2.8 1.75 3.3 5.28 1.6 7.97C18.9 16.65 12 21 12 21z"/></svg>
        </button>
        <img src="${gallery[0]}" alt="${product.name}" loading="lazy" data-fallback="${product.imageFallback || ''}" onerror="handleImageError(this)">
        ${dots}
      </div>
      <div class="product-body">
        <div class="product-brand">${product.brand}</div>
        <div class="product-row">
          <span class="product-name">${product.name}</span>
          <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
        </div>

        <!-- CRISPY BUTTON -->
        <button class="product-inquiry-btn" onclick="openLensModal('${product.id}')">
          <svg style="width:14px; height:14px; fill:#25D366;" viewBox="0 0 24 24"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0 0 12.04 2zm5.8 14.14c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.56-1.17-2.97 0-1.42.74-2.11 1-2.4.26-.29.56-.36.75-.36h.54c.17 0 .4-.03.63.48.24.55.8 1.9.87 2.04.07.14.11.3.02.49-.09.19-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.57.16.28.72 1.19 1.55 1.93 1.07.95 1.97 1.25 2.25 1.39.28.14.44.12.6-.07.16-.19.68-.79.87-1.06.18-.27.36-.22.6-.13.24.09 1.55.73 1.82.87.27.14.45.2.51.32.07.12.07.68-.17 1.36z"/></svg>
          Inquiry / Lenses
        </button>
      </div>
    </div>
  `;
}

function renderProductGrid(containerId, products) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (products.length === 0) {
    el.innerHTML = `<p style="grid-column:1/-1; color:var(--muted); padding:32px 0;">No frames match that search.</p>`;
    return;
  }
  el.innerHTML = products.map(productCardHtml).join('');
  observeReveals();
}

// ============================================================
// Lens Modal System — two levels:
//  1) openLensModal(productId)   -> shows the lens CATEGORIES
//  2) openLensSubModal(catId)    -> shows that category's sub-types
//  sendInquiry(optionIndex) sends the final WhatsApp message.
// ============================================================
let activeProduct = null;
let activeCategory = null;

function ensureLensModalEl() {
  let modal = document.getElementById('lens-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'lens-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeLensModal(); });
  }
  return modal;
}

function openLensModal(productId) {
    activeProduct = PRODUCTS.find(p => p.id === productId);
    activeCategory = null;
    const modal = ensureLensModalEl();

    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closeLensModal()">✕</button>
            <h2 class="modal-title">Select Lens Type</h2>
            <p class="modal-subtitle">Frame: <b>${activeProduct.name}</b> (${activeProduct.brand})</p>
            <div class="lens-category-grid">
                ${LENS_CATEGORIES.map(cat => `
                    <button class="lens-category-card" onclick="openLensSubModal('${cat.id}')">
                        <span class="lens-category-name">${cat.name}<small class="lens-category-price">${cat.from || ''}</small></span>
                        <span class="lens-category-arrow">→</span>
                    </button>
                `).join('')}
            </div>
        </div>
    `;
    modal.classList.add('open');
}

function openLensSubModal(categoryId) {
    activeCategory = LENS_CATEGORIES.find(c => c.id === categoryId);
    if (!activeCategory || !activeProduct) return;
    const modal = ensureLensModalEl();

    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closeLensModal()">✕</button>
            <button class="modal-back" onclick="openLensModal('${activeProduct.id}')">← Back</button>
            <h2 class="modal-title">${activeCategory.name}</h2>
            <p class="modal-subtitle">Frame: <b>${activeProduct.name}</b> (${activeProduct.brand})</p>
            ${activeCategory.blurb ? `<p class="modal-blurb">${activeCategory.blurb}</p>` : ''}
            <div class="lens-grid">
                ${activeCategory.options.map((opt, i) => `
                    <div class="lens-option" onclick="sendInquiry(${i})">
                        <div class="lens-info">
                            <span>${opt.name}</span>
                            <span>${opt.price}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    modal.classList.add('open');
}

function closeLensModal() {
    const modal = document.getElementById('lens-modal');
    if (modal) modal.classList.remove('open');
}

function sendInquiry(optionIndex) {
    if (!activeCategory || !activeProduct) return;
    const opt = activeCategory.options[optionIndex];
    const selectedLens = { name: `${activeCategory.name} — ${opt.name}`, price: opt.price };
    const url = whatsappInquiryLink(activeProduct, selectedLens);
    window.open(url, '_blank');
    closeLensModal();
}

// ---- Lightbox ----
let lightboxImages = [];
let lightboxIndex = 0;

function openLightbox(images, startIndex, caption) {
  lightboxImages = Array.isArray(images) ? images : [images];
  lightboxIndex = startIndex || 0;

  let lb = document.getElementById('lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.className = 'lightbox';
    lb.innerHTML = `
      <button class="lightbox-close" onclick="closeLightbox()">✕</button>
      <button class="lightbox-prev" onclick="stepLightbox(-1)">‹</button>
      <img id="lightbox-img" src="" alt="">
      <button class="lightbox-next" onclick="stepLightbox(1)">›</button>
      <div class="lightbox-caption" id="lightbox-caption"></div>
    `;
    document.body.appendChild(lb);
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  }
  document.getElementById('lightbox-caption').textContent = caption || '';
  renderLightboxImage();
  lb.classList.add('open');
}

function renderLightboxImage() {
  document.getElementById('lightbox-img').src = lightboxImages[lightboxIndex];
  const lb = document.getElementById('lightbox');
  const multi = lightboxImages.length > 1;
  lb.querySelector('.lightbox-prev').style.display = multi ? '' : 'none';
  lb.querySelector('.lightbox-next').style.display = multi ? '' : 'none';
}

function stepLightbox(dir) {
  lightboxIndex = (lightboxIndex + dir + lightboxImages.length) % lightboxImages.length;
  renderLightboxImage();
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
}

// ---- FAQ & Forms ----
function initFaq() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

function initCollectionControls() {
  const searchInput = document.getElementById('search-input');
  const sortSelect = document.getElementById('sort-select');
  const countEl = document.getElementById('result-count');
  let activeCategoryFilter = 'All';

  function apply() {
    const query = (searchInput?.value || '').toLowerCase().trim();
    const sortBy = sortSelect?.value || 'popularity';
    let list = PRODUCTS.filter(p => {
      const matchesCategory = activeCategoryFilter === 'All'
        || (activeCategoryFilter === '__favorites__' ? isFavorite(p.id) : p.category === activeCategoryFilter);
      const matchesQuery = !query || p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
    if (sortBy === 'price-asc') list.sort((a,b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a,b) => b.price - a.price);
    if (sortBy === 'name') list.sort((a,b) => a.name.localeCompare(b.name));

    renderProductGrid('collection-grid', list);
    if (countEl) {
      const label = activeCategoryFilter === '__favorites__'
        ? `${list.length} favourite${list.length === 1 ? '' : 's'}`
        : `${list.length} product${list.length === 1 ? '' : 's'}`;
      countEl.textContent = label;
    }
  }

  searchInput?.addEventListener('input', apply);
  sortSelect?.addEventListener('change', apply);

  // Delegated so it still works for chips added dynamically (e.g. the
  // "Favourites" chip appended after the category chips render).
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    activeCategoryFilter = chip.dataset.category;
    apply();
  });

  // Deep link support: collection.html?fav=1 opens straight into Favourites
  const params = new URLSearchParams(window.location.search);
  if (params.get('fav') === '1') {
    const favChip = document.querySelector('.chip[data-category="__favorites__"]');
    if (favChip) {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      favChip.classList.add('active');
      activeCategoryFilter = '__favorites__';
    }
  }

  window.__refreshCollectionGrid = apply;
  apply();
}

// ---- Initialization ----
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let revealObserver;

function observeReveals() {
  if (prefersReducedMotion) return;
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  }
  document.querySelectorAll('.reveal:not(.reveal-in)').forEach(el => revealObserver.observe(el));
}

document.addEventListener('click', (e) => {
  const dot = e.target.closest('.product-dot');
  if (dot) {
    e.stopPropagation();
    const wrap = dot.closest('.product-image-wrap');
    const images = JSON.parse(wrap.dataset.images);
    const idx = Number(dot.dataset.idx);
    wrap.dataset.active = idx;
    wrap.querySelector('img').src = images[idx];
    wrap.querySelectorAll('.product-dot').forEach(d => d.classList.toggle('active', Number(d.dataset.idx) === idx));
    return;
  }

  const wrap = e.target.closest('.product-image-wrap');
  if (wrap) {
    const images = JSON.parse(wrap.dataset.images);
    const idx = Number(wrap.dataset.active || 0);
    openLightbox(images, idx, wrap.dataset.caption);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  renderFloatingWhatsapp();
  initFaq();
  initScrollEffects();
  updateFavoritesBadge();
  document.querySelectorAll('section:not(.hero) > .wrap > *, .cta-band').forEach(el => el.classList.add('reveal'));
  observeReveals();
});