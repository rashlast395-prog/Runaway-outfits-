const CATALOG = {
  source: 'https://nike-makknzjs.myshopify.com/pages/runway',
  looks: [
    {
      name: 'The City Edit',
      description: 'A charcoal knit and easy denim.',
      image: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-1.webp',
      products: ['tatum-5-orbit-copy', 'tshirt', 'sweatshirt']
    },
    {
      name: 'Gallery Opening',
      description: 'A clean white tee and relaxed denim.',
      image: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-5.webp',
      products: ['tatum-5-orbit', 'hoodie-black', 'tshirt']
    },
    {
      name: 'Gallery Opening',
      description: 'Olive knitwear. A grounded palette.',
      image: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-4.webp',
      products: ['sweatshirt-plus', 'tatum-5-orbit', 'tshirt']
    },
    {
      name: 'Studio Day',
      description: 'Black, white and laid-back denim.',
      image: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-6.webp',
      products: ['hoodie-black', 'tatum-5-orbit-copy', 'tshirt']
    },
    {
      name: 'Studio Day',
      description: 'Burgundy layers. A tailored perspective.',
      image: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-3.webp',
      products: ['sweatshirt', 'tatum-5-orbit', 'tshirt']
    },
    {
      name: 'Studio Day',
      description: 'A grey crew and your favourite denim.',
      image: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-2.webp',
      products: ['hoodie', 'air-jordan-12-retro-copy', 'tshirt']
    }
  ],
  items: [
    {
      id: 'tatum-5-orbit-copy',
      name: 'Air Jordan 12 Retro',
      vendor: 'Nikey | Password: 1',
      category: 'orbit',
      type: 'From the original lookbook',
      price: 149.0,
      image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit-copy.webp',
      optionLabel: 'Shoe size',
      sizes: ['40', '41', '42', '43', '44', '45', '46'],
      colors: [
        { name: 'Cream / Espresso', hex: '#d8d2c7' },
        { name: 'Triple Black', hex: '#181818' },
        { name: 'Sail / Crimson', hex: '#b8332a' }
      ],
      baseIds: [57015167025457, 57015167058225, 57015167090993, 57015167123761, 57015167156529, 57015167189297, 57015167222065],
      url: 'https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy'
    },
    {
      id: 'tshirt',
      name: 'Tshirt',
      vendor: 'Nike',
      category: 'rail',
      type: 'From the original lookbook',
      price: 199.0,
      image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp',
      optionLabel: 'Size',
      sizes: ['S', 'L', 'M', 'XL'],
      colors: [
        { name: 'Washed Black', hex: '#1f1e1d' },
        { name: 'Chalk White', hex: '#f2efe9' },
        { name: 'Heather Ash', hex: '#9b9892' }
      ],
      baseIds: [56835911582001, 56835911614769, 56835911647537, 56835911680305],
      url: 'https://nike-makknzjs.myshopify.com/products/tshirt'
    },
    {
      id: 'sweatshirt',
      name: 'Sweatshirt',
      vendor: 'Nike',
      category: 'rail',
      type: 'From the original lookbook',
      price: 199.0,
      image: 'https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt.webp',
      optionLabel: 'Size',
      sizes: ['S', 'L', 'M', 'XL'],
      colors: [
        { name: 'Oatmeal', hex: '#d7cec0' },
        { name: 'Charcoal', hex: '#383735' },
        { name: 'Burgundy', hex: '#63292d' }
      ],
      baseIds: [56835806396721, 56835806429489, 56835806462257, 56835806495025],
      url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt'
    },
    {
      id: 'tatum-5-orbit',
      name: 'Tatum 5 Orbit',
      vendor: 'Nikey | Password: 1',
      category: 'orbit',
      type: 'From the original lookbook',
      price: 149.0,
      image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp',
      optionLabel: 'Shoe size',
      sizes: ['40', '41', '42', '43', '44', '45', '46'],
      colors: [
        { name: 'White / Cement', hex: '#eceae4' },
        { name: 'Infrared / Black', hex: '#272524' },
        { name: 'Wolf Grey', hex: '#8b8984' }
      ],
      baseIds: [57015166730545, 57015166763313, 57015166796081, 57015166828849, 57015166861617, 57015166894385, 57015166927153],
      url: 'https://nike-makknzjs.myshopify.com/products/tatum-5-orbit'
    },
    {
      id: 'hoodie-black',
      name: 'Hoodie Black',
      vendor: 'Nike',
      category: 'rail',
      type: 'From the original lookbook',
      price: 199.0,
      image: 'https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp',
      optionLabel: 'Size',
      sizes: ['S', 'L', 'M', 'XL'],
      colors: [
        { name: 'Pitch Black', hex: '#141414' },
        { name: 'Slate Olive', hex: '#4d5548' },
        { name: 'Ash Grey', hex: '#a4a39f' }
      ],
      baseIds: [56836251681073, 56836251713841, 56836251746609, 56836251779377],
      url: 'https://nike-makknzjs.myshopify.com/products/hoodie-black'
    },
    {
      id: 'sweatshirt-plus',
      name: 'Sweatshirt Plus',
      vendor: 'Nike',
      category: 'rail',
      type: 'From the original lookbook',
      price: 199.0,
      image: 'https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt-plus.webp',
      optionLabel: 'Size',
      sizes: ['S', 'L', 'M', 'XL'],
      colors: [
        { name: 'Bottle Green', hex: '#234232' },
        { name: 'Obsidian', hex: '#18191d' },
        { name: 'Stone', hex: '#c4beb4' }
      ],
      baseIds: [56836143743281, 56836143776049, 56836143808817, 56836143841585],
      url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt-plus'
    },
    {
      id: 'hoodie',
      name: 'Hoodie',
      vendor: 'Nike',
      category: 'rail',
      type: 'From the original lookbook',
      price: 199.0,
      image: 'https://reel-ref-try-the-look.vercel.app/assets/source-hoodie.webp',
      optionLabel: 'Size',
      sizes: ['S', 'L', 'M', 'XL'],
      colors: [
        { name: 'Heather Grey', hex: '#b6b6b4' },
        { name: 'Washed Black', hex: '#1e1d1c' },
        { name: 'Ecru', hex: '#eae5da' }
      ],
      baseIds: [56836002185521, 56836002218289, 56836002251057, 56836002283825],
      url: 'https://nike-makknzjs.myshopify.com/products/hoodie'
    },
    {
      id: 'air-jordan-12-retro-copy',
      name: 'Luka 5',
      vendor: 'Nikey | Password: 1',
      category: 'orbit',
      type: 'From the original lookbook',
      price: 149.0,
      image: 'https://reel-ref-try-the-look.vercel.app/assets/source-air-jordan-12-retro-copy.webp',
      optionLabel: 'Shoe size',
      sizes: ['40', '41', '42', '43', '44', '45', '46'],
      colors: [
        { name: 'Black / White', hex: '#181818' },
        { name: 'Bone / Slate', hex: '#d7d2c9' },
        { name: 'Midnight Navy', hex: '#1d2b3a' }
      ],
      baseIds: [57015176364337, 57015176397105, 57015176429873, 57015176462641, 57015176495409, 57015176528177, 57015176560945],
      url: 'https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy'
    }
  ]
};

// Expand every item's (size x color) variant matrix while preserving original variant IDs on color 0
for (const item of CATALOG.items) {
  item.variants = [];
  item.colors.forEach((col, cIdx) => {
    item.sizes.forEach((size, sIdx) => {
      const baseId = item.baseIds[sIdx];
      const id = cIdx === 0 ? baseId : baseId + cIdx * 1000000;
      item.variants.push({
        id,
        a: true,
        o: [size, col.name],
        hex: col.hex
      });
    });
  });
}

const STORAGE_KEY = 'runway-styling-bag-v3';
const ORDERS_KEY = 'runway-orders-v1';
const usdFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function hexToRgb(hex) {
  const clean = String(hex || '#151413').replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

function isSkinPixel(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (r > 95 && g > 40 && b > 20 && max - min > 14 && Math.abs(r - g) > 12 && r > g && r > b) {
    return true;
  }
  if (r > 65 && g > 32 && b > 16 && r > g + 10 && g >= b + 4 && r - b > 18) {
    return true;
  }
  return false;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / Math.max(0.0001, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function recolorForegroundPixel(r, g, b, tr, tg, tb, strength) {
  const origL = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const targL = (0.299 * tr + 0.587 * tg + 0.114 * tb) / 255;
  const normL = clamp((origL - 0.06) / 0.86, 0, 1);
  const detailBoost = 0.34 + 0.86 * normL;
  const hl = origL > 0.78 ? (origL - 0.78) * 1.15 : 0;

  let nr;
  let ng;
  let nb;
  if (targL > 0.08) {
    nr = clamp((tr * detailBoost) + hl * 255, 0, 255);
    ng = clamp((tg * detailBoost) + hl * 255, 0, 255);
    nb = clamp((tb * detailBoost) + hl * 255, 0, 255);
  } else {
    // Deep charcoal / black preserves crease detail without crushing highlights
    const darkScale = 0.22 + 0.36 * normL;
    nr = clamp(255 * normL * darkScale + tr * 0.4 + hl * 120, 0, 255);
    ng = clamp(255 * normL * darkScale + tg * 0.4 + hl * 120, 0, 255);
    nb = clamp(255 * normL * darkScale + tb * 0.4 + hl * 120, 0, 255);
  }

  return [
    Math.round(r + (nr - r) * strength),
    Math.round(g + (ng - g) * strength),
    Math.round(b + (nb - b) * strength)
  ];
}

const imageLoadCache = new Map();
const productColorCache = new Map();
const outfitColorCache = new Map();

function loadCorsImage(url) {
  if (imageLoadCache.has(url)) return imageLoadCache.get(url);
  const p = new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = url;
  });
  imageLoadCache.set(url, p);
  return p;
}

function markBlurUpReady(img, containerEl) {
  if (!img) return;
  const finish = () => {
    img.classList.add('is-decoded');
    if (containerEl) containerEl.classList.add('is-img-ready');
  };
  const tryDecode = () => {
    if (typeof img.decode === 'function') {
      img.decode().then(finish).catch(() => {
        if (img.complete && img.naturalWidth > 0) finish();
      });
    } else if (img.complete && img.naturalWidth > 0) {
      finish();
    }
  };
  if (img.complete && img.naturalWidth > 0) {
    tryDecode();
  } else {
    img.addEventListener('load', tryDecode, { once: true });
  }
}

async function getRecoloredProductUrl(src, colorHex, colorIndex) {
  if (!colorHex || colorIndex <= 0) return src;
  const cacheKey = `${src}::${colorHex}`;
  if (productColorCache.has(cacheKey)) return productColorCache.get(cacheKey);

  try {
    const img = await loadCorsImage(src);
    const maxDim = 420;
    const scale = Math.min(1, maxDim / Math.max(1, img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return src;

    ctx.drawImage(img, 0, 0, w, h);
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const { r: tr, g: tg, b: tb } = hexToRgb(colorHex);

    for (let i = 0; i < d.length; i += 4) {
      const a = d[i + 3];
      if (a < 20) continue;
      const r = d[i];
      const g = d[i + 1];
      const b = d[i + 2];
      // Preserve clean near-white studio background
      if (r > 246 && g > 246 && b > 246) continue;
      const [nr, ng, nb] = recolorForegroundPixel(r, g, b, tr, tg, tb, 0.86);
      d[i] = nr;
      d[i + 1] = ng;
      d[i + 2] = nb;
    }

    ctx.putImageData(imgData, 0, 0);
    const outUrl = canvas.toDataURL('image/webp', 0.9);
    productColorCache.set(cacheKey, outUrl);
    return outUrl;
  } catch {
    return src;
  }
}

async function applyProductRecolor(imgEl, src, colorHex, colorIndex) {
  if (!imgEl) return;
  const reqToken = `${src}::${colorIndex}::${colorHex}`;
  imgEl.dataset.colorReq = reqToken;
  const nextUrl = await getRecoloredProductUrl(src, colorHex, colorIndex);
  if (imgEl.dataset.colorReq !== reqToken) return;
  if (imgEl.getAttribute('src') !== nextUrl) {
    imgEl.src = nextUrl;
  }
  markBlurUpReady(imgEl, imgEl.closest('.rw__media, .pd-media, .col-card-img, .rw__figure'));
}

async function getRecoloredOutfitUrl(src, layers) {
  const active = layers.filter((l) => l && l.colorIndex > 0 && l.hex);
  if (active.length === 0) return src;

  const key = `${src}::${active.map((l) => `${l.zone}:${l.hex}`).join('|')}`;
  if (outfitColorCache.has(key)) return outfitColorCache.get(key);

  try {
    const img = await loadCorsImage(src);
    const maxH = 900;
    const scale = Math.min(1, maxH / Math.max(1, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return src;

    ctx.drawImage(img, 0, 0, w, h);
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;

    // Detect non-transparent full-body silhouette vertical bounds
    let minY = h - 1;
    let maxY = 0;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x += 2) {
        if (d[(y * w + x) * 4 + 3] > 40) {
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    const bodyH = Math.max(1, maxY - minY);

    const parsedLayers = active.map((l) => ({
      ...l,
      rgb: hexToRgb(l.hex)
    }));

    for (let y = minY; y <= maxY; y++) {
      const yRel = (y - minY) / bodyH;
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        if (d[idx + 3] < 40) continue;

        const r = d[idx];
        const g = d[idx + 1];
        const b = d[idx + 2];

        // Find strongest matching garment zone at this vertical coordinate
        let bestLayer = null;
        let bestWeight = 0;

        for (const layer of parsedLayers) {
          let weight = 0;
          if (layer.zone === 'shoes') {
            weight = smoothstep(0.82, 0.87, yRel);
          } else if (layer.zone === 'outerwear') {
            if (isSkinPixel(r, g, b)) continue;
            weight = smoothstep(0.16, 0.21, yRel) * (1 - smoothstep(0.45, 0.51, yRel));
          } else if (layer.zone === 'tee') {
            if (isSkinPixel(r, g, b)) continue;
            const hem = smoothstep(0.44, 0.49, yRel) * (1 - smoothstep(0.55, 0.60, yRel));
            const collar = smoothstep(0.16, 0.19, yRel) * (1 - smoothstep(0.23, 0.27, yRel));
            weight = Math.max(hem, collar * 0.85);
          }

          if (weight > bestWeight) {
            bestWeight = weight;
            bestLayer = layer;
          }
        }

        if (bestLayer && bestWeight > 0.04) {
          const [nr, ng, nb] = recolorForegroundPixel(
            r,
            g,
            b,
            bestLayer.rgb.r,
            bestLayer.rgb.g,
            bestLayer.rgb.b,
            0.84 * bestWeight
          );
          d[idx] = nr;
          d[idx + 1] = ng;
          d[idx + 2] = nb;
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
    const outUrl = canvas.toDataURL('image/webp', 0.9);
    outfitColorCache.set(key, outUrl);
    return outUrl;
  } catch {
    return src;
  }
}

function validateCatalog(data) {
  if (!data || !Array.isArray(data.items)) {
    throw new Error('The product list could not load.');
  }
  const byVariant = new Map();
  const byItemId = new Map();
  const byName = new Map();

  for (const item of data.items) {
    if (
      !item ||
      typeof item.id !== 'string' ||
      !item.id ||
      typeof item.name !== 'string' ||
      !item.name ||
      typeof item.price !== 'number' ||
      !Number.isFinite(item.price) ||
      item.price < 0 ||
      !Array.isArray(item.variants)
    ) {
      throw new Error('The product list is unavailable.');
    }
    byItemId.set(item.id, item);
    byName.set(item.name, item);

    for (const v of item.variants) {
      if (
        !v ||
        !Number.isSafeInteger(v.id) ||
        typeof v.a !== 'boolean' ||
        !Array.isArray(v.o) ||
        !v.o.every((s) => typeof s === 'string')
      ) {
        throw new Error('The product list is unavailable.');
      }
      byVariant.set(v.id, { item, variant: v });
    }
  }
  return { byVariant, byItemId, byName };
}

function createStoreController() {
  const { byVariant, byItemId, byName } = validateCatalog(CATALOG);
  let bag = loadBag();
  let orders = loadOrders();
  let toastTimer = 0;
  let activeBagTab = 'bag';
  let expressCheckoutItems = null;
  let payMethod = 'card';

  const bagDialog = document.getElementById('bag-dialog');
  const openBagBtn = document.getElementById('open-bag');
  const closeBagBtn = document.getElementById('close-bag');
  const bagItemsEl = document.getElementById('bag-items');
  const bagSummaryEl = document.getElementById('bag-summary');
  const bagTotalEl = document.getElementById('bag-total');
  const bagActionsEl = document.getElementById('bag-actions');
  const checkoutBagBtn = document.getElementById('checkout-bag');
  const exportBagBtn = document.getElementById('export-bag');
  const bagTabButtons = Array.from(document.querySelectorAll('[data-bag-tab]'));

  const statusEl = document.getElementById('bag-status');
  const statusMsgEl = document.getElementById('bag-status-msg');
  const statusViewBtn = document.getElementById('bag-status-view');
  const statusCheckoutBtn = document.getElementById('bag-status-checkout');

  const productDialog = document.getElementById('product-dialog');
  const closeProductBtn = document.getElementById('close-product');
  const productBodyEl = document.getElementById('product-dialog-body');

  const collectionDialog = document.getElementById('collection-dialog');
  const closeCollectionBtn = document.getElementById('close-collection');
  const collectionTitleEl = document.getElementById('collection-dialog-title');
  const collectionBodyEl = document.getElementById('collection-dialog-body');

  const checkoutDialog = document.getElementById('checkout-dialog');
  const closeCheckoutBtn = document.getElementById('close-checkout');
  const checkoutBodyEl = document.getElementById('checkout-dialog-body');

  function loadBag() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(
          (e) =>
            e &&
            Number.isSafeInteger(e.id) &&
            Number.isSafeInteger(e.quantity) &&
            e.quantity >= 1 &&
            e.quantity <= 20
        )
        .slice(0, 50)
        .map((e) => ({ id: e.id, quantity: e.quantity }));
    } catch {
      return [];
    }
  }

  function saveBag() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore
    }
  }

  function loadOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(0, 25) : [];
    } catch {
      return [];
    }
  }

  function saveOrders() {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  }

  function updateCounters() {
    const totalCount = bag.reduce((sum, e) => sum + e.quantity, 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(totalCount);
    });
  }

  function computeTotals(entries) {
    const valid = entries.filter((e) => byVariant.has(e.id));
    let subtotal = 0;
    const itemCounts = new Map();

    for (const entry of valid) {
      const { item } = byVariant.get(entry.id);
      subtotal += item.price * entry.quantity;
      itemCounts.set(item.id, (itemCounts.get(item.id) || 0) + entry.quantity);
    }

    // Check how many complete 3-piece look bundles are satisfied
    let bundleCount = 0;
    const remaining = new Map(itemCounts);
    for (const look of CATALOG.looks) {
      while (look.products.every((pid) => (remaining.get(pid) || 0) >= 1)) {
        bundleCount += 1;
        for (const pid of look.products) {
          remaining.set(pid, (remaining.get(pid) || 0) - 1);
        }
      }
    }

    const bundleDiscount = Number((bundleCount * 547.0 * 0.1).toFixed(2));
    const afterDiscount = Math.max(0, subtotal - bundleDiscount);
    return { valid, subtotal, bundleCount, bundleDiscount, afterDiscount };
  }

  function showToast(msg) {
    if (!statusEl || !statusMsgEl) return;
    window.clearTimeout(toastTimer);
    statusMsgEl.textContent = msg;
    statusEl.classList.add('is-on');
    toastTimer = window.setTimeout(() => {
      statusEl.classList.remove('is-on');
    }, 3500);
  }

  function setupBackdropClose(dialog) {
    if (!dialog) return;
    dialog.addEventListener('click', (e) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      ) {
        dialog.close();
      }
    });
  }

  function renderBag() {
    if (!bagItemsEl || !bagTotalEl || !exportBagBtn || !checkoutBagBtn) return;

    bagTabButtons.forEach((btn) => {
      btn.setAttribute('aria-selected', btn.dataset.bagTab === activeBagTab ? 'true' : 'false');
    });

    bagItemsEl.innerHTML = '';
    if (bagSummaryEl) bagSummaryEl.innerHTML = '';

    if (activeBagTab === 'orders') {
      if (bagSummaryEl) bagSummaryEl.hidden = true;
      bagTotalEl.hidden = true;
      if (bagActionsEl) bagActionsEl.hidden = true;

      if (orders.length === 0) {
        const p = document.createElement('p');
        p.className = 'bag-note';
        p.textContent = 'No completed orders yet. Add pieces or a full look to place your first order.';
        bagItemsEl.appendChild(p);
        return;
      }

      for (const ord of orders) {
        const card = document.createElement('div');
        card.className = 'order-history-card';

        const top = document.createElement('div');
        top.style.display = 'flex';
        top.style.justifyContent = 'space-between';
        top.style.fontWeight = '600';

        const idSpan = document.createElement('span');
        idSpan.textContent = `Order #${ord.orderNumber}`;
        const totSpan = document.createElement('span');
        totSpan.textContent = usdFormat.format(ord.total);
        top.append(idSpan, totSpan);

        const dateP = document.createElement('div');
        dateP.style.color = '#66625c';
        dateP.textContent = `${ord.date} · ${ord.items.length} item(s) · ${ord.shippingLabel}`;

        const itemsList = document.createElement('div');
        itemsList.style.color = '#151413';
        itemsList.textContent = ord.items
          .map((i) => `${i.name} (${i.color}, ${i.size}) ×${i.quantity}`)
          .join(' · ');

        card.append(top, dateP, itemsList);
        bagItemsEl.appendChild(card);
      }
      return;
    }

    if (bagSummaryEl) bagSummaryEl.hidden = false;
    bagTotalEl.hidden = false;
    if (bagActionsEl) bagActionsEl.hidden = false;

    const { valid, subtotal, bundleCount, bundleDiscount, afterDiscount } = computeTotals(bag);

    if (valid.length === 0) {
      const emptyP = document.createElement('p');
      emptyP.className = 'bag-note';
      emptyP.textContent = 'Your styling bag is empty. Choose a color and size beside any piece to add it.';
      bagItemsEl.appendChild(emptyP);
      bagTotalEl.innerHTML = '';
      checkoutBagBtn.disabled = true;
      exportBagBtn.disabled = true;
      return;
    }

    for (const entry of valid) {
      const { item, variant } = byVariant.get(entry.id);
      const [size, colorName] = variant.o;

      const row = document.createElement('div');
      row.className = 'bag-row';
      row.style.setProperty('--rw-swatch', variant.hex || '#151413');

      const img = document.createElement('img');
      const colorIdx = item.colors.findIndex((c) => c.name === colorName);
      img.src = item.image;
      img.alt = item.name;
      img.width = 64;
      img.height = 82;
      applyProductRecolor(img, item.image, variant.hex || item.colors[0].hex, Math.max(0, colorIdx));

      const info = document.createElement('div');
      const h3 = document.createElement('h3');
      h3.textContent = item.name;

      const meta = document.createElement('p');
      meta.textContent = `Color ${colorName} · Size ${size} · ${usdFormat.format(item.price)}`;

      const controls = document.createElement('div');
      controls.className = 'bag-row-controls';

      const qtyBox = document.createElement('div');
      qtyBox.className = 'bag-qty';

      const decBtn = document.createElement('button');
      decBtn.type = 'button';
      decBtn.setAttribute('aria-label', `Decrease quantity of ${item.name}`);
      decBtn.textContent = '−';
      decBtn.addEventListener('click', () => {
        if (entry.quantity > 1) {
          entry.quantity -= 1;
        } else {
          bag = bag.filter((e) => e.id !== entry.id);
        }
        saveBag();
        updateCounters();
        renderBag();
      });

      const qtySpan = document.createElement('span');
      qtySpan.textContent = String(entry.quantity);

      const incBtn = document.createElement('button');
      incBtn.type = 'button';
      incBtn.setAttribute('aria-label', `Increase quantity of ${item.name}`);
      incBtn.textContent = '+';
      incBtn.addEventListener('click', () => {
        if (entry.quantity < 20) {
          entry.quantity += 1;
          saveBag();
          updateCounters();
          renderBag();
        }
      });

      qtyBox.append(decBtn, qtySpan, incBtn);

      const quickEditBtn = document.createElement('button');
      quickEditBtn.type = 'button';
      quickEditBtn.className = 'bag-row-link';
      quickEditBtn.textContent = 'Change color / size';
      quickEditBtn.addEventListener('click', () => {
        bagDialog.close();
        openProductModal(item.id, size, colorName);
      });

      controls.append(qtyBox, quickEditBtn);
      info.append(h3, meta, controls);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'bag-remove';
      removeBtn.setAttribute('aria-label', `Remove ${item.name}`);
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', () => {
        bag = bag.filter((e) => e.id !== entry.id);
        saveBag();
        updateCounters();
        renderBag();
      });

      row.append(img, info, removeBtn);
      bagItemsEl.appendChild(row);
    }

    if (bagSummaryEl) {
      const subLine = document.createElement('div');
      subLine.className = 'bag-summary-line';
      subLine.innerHTML = `<span>Subtotal</span><span>${usdFormat.format(subtotal)}</span>`;
      bagSummaryEl.appendChild(subLine);

      if (bundleDiscount > 0) {
        const discLine = document.createElement('div');
        discLine.className = 'bag-summary-line is-discount';
        discLine.innerHTML = `<span>Complete the look (10% × ${bundleCount})</span><span>−${usdFormat.format(bundleDiscount)}</span>`;
        bagSummaryEl.appendChild(discLine);
      }

      const shipLine = document.createElement('div');
      shipLine.className = 'bag-summary-line';
      shipLine.innerHTML = `<span>Estimated shipping</span><span>${afterDiscount >= 250 ? 'Free' : usdFormat.format(12)}</span>`;
      bagSummaryEl.appendChild(shipLine);
    }

    bagTotalEl.innerHTML = `<span>Total</span><span>${usdFormat.format(afterDiscount)}</span>`;
    checkoutBagBtn.disabled = false;
    exportBagBtn.disabled = false;
  }

  function add(items, silentToast = false) {
    if (!Array.isArray(items) || items.length === 0) return;

    for (const req of items) {
      const id = Number(req && req.id);
      const match = Number.isSafeInteger(id) ? byVariant.get(id) : null;
      if (!match || !match.variant.a) {
        throw new Error('Please choose an available size and color.');
      }
    }

    for (const req of items) {
      const id = Number(req.id);
      const qty = clamp(Number(req.quantity) || 1, 1, 20);
      const existing = bag.find((e) => e.id === id);
      if (existing) {
        existing.quantity = Math.min(20, existing.quantity + qty);
      } else if (bag.length < 50) {
        bag.push({ id, quantity: qty });
      }
    }

    saveBag();
    updateCounters();
    if (bagDialog && bagDialog.open) {
      renderBag();
    }
    if (!silentToast) {
      showToast(items.length === 1 ? 'Piece added to your bag' : 'Full look added to your bag');
    }
  }

  function openBag(tab = 'bag') {
    if (!bagDialog) return;
    activeBagTab = tab;
    renderBag();
    if (!bagDialog.open) bagDialog.showModal();
  }

  function openProductModal(itemId, initialSize, initialColor) {
    const item = byItemId.get(itemId);
    if (!item || !productDialog || !productBodyEl) return;

    let selectedColor = initialColor && item.colors.some((c) => c.name === initialColor)
      ? initialColor
      : item.colors[0].name;
    let selectedSize = initialSize && item.sizes.includes(initialSize)
      ? initialSize
      : item.sizes[0];
    let quantity = 1;

    const getVariant = () =>
      item.variants.find((v) => v.o[0] === selectedSize && v.o[1] === selectedColor);

    const render = () => {
      const v = getVariant() || item.variants[0];
      const colorObj = item.colors.find((c) => c.name === selectedColor) || item.colors[0];

      productBodyEl.innerHTML = '';
      const layout = document.createElement('div');
      layout.className = 'pd-layout';

      const media = document.createElement('div');
      media.className = 'pd-media';
      media.style.setProperty('--rw-swatch', colorObj.hex);
      const img = document.createElement('img');
      const colIdx = item.colors.findIndex((c) => c.name === selectedColor);
      img.src = item.image;
      img.alt = item.name;
      applyProductRecolor(img, item.image, colorObj.hex, Math.max(0, colIdx));
      media.appendChild(img);

      const details = document.createElement('div');
      details.className = 'pd-details';

      const vendor = document.createElement('span');
      vendor.className = 'pd-vendor';
      vendor.textContent = item.vendor;

      const title = document.createElement('h2');
      title.className = 'pd-title';
      title.textContent = item.name;

      const price = document.createElement('div');
      price.className = 'pd-price';
      price.textContent = usdFormat.format(item.price);

      // Color fieldset
      const colorFs = document.createElement('fieldset');
      colorFs.className = 'rw__opt';
      const colorLeg = document.createElement('legend');
      colorLeg.className = 'rw__opt-name';
      colorLeg.textContent = `Color: ${selectedColor}`;
      const colorVals = document.createElement('div');
      colorVals.className = 'rw__opt-vals';

      for (const c of item.colors) {
        const lbl = document.createElement('label');
        lbl.className = 'rw__pill';
        const inp = document.createElement('input');
        inp.type = 'radio';
        inp.name = 'pd-color';
        inp.value = c.name;
        inp.checked = c.name === selectedColor;
        inp.addEventListener('change', () => {
          selectedColor = c.name;
          render();
        });
        const span = document.createElement('span');
        span.className = 'rw__pill-label';
        const dot = document.createElement('span');
        dot.className = 'rw__pill-dot';
        dot.style.setProperty('--pill-hex', c.hex);
        span.append(dot, document.createTextNode(c.name));
        lbl.append(inp, span);
        colorVals.appendChild(lbl);
      }
      colorFs.append(colorLeg, colorVals);

      // Size fieldset
      const sizeFs = document.createElement('fieldset');
      sizeFs.className = 'rw__opt';
      const sizeLeg = document.createElement('legend');
      sizeLeg.className = 'rw__opt-name';
      sizeLeg.textContent = item.optionLabel;
      const sizeVals = document.createElement('div');
      sizeVals.className = 'rw__opt-vals';

      for (const s of item.sizes) {
        const lbl = document.createElement('label');
        lbl.className = 'rw__pill';
        const inp = document.createElement('input');
        inp.type = 'radio';
        inp.name = 'pd-size';
        inp.value = s;
        inp.checked = s === selectedSize;
        inp.addEventListener('change', () => {
          selectedSize = s;
          render();
        });
        const span = document.createElement('span');
        span.className = 'rw__pill-label';
        span.textContent = s;
        lbl.append(inp, span);
        sizeVals.appendChild(lbl);
      }
      sizeFs.append(sizeLeg, sizeVals);

      // Quantity
      const qtyWrap = document.createElement('div');
      qtyWrap.style.display = 'flex';
      qtyWrap.style.alignItems = 'center';
      qtyWrap.style.gap = '12px';
      const qtyLbl = document.createElement('span');
      qtyLbl.style.fontSize = '11px';
      qtyLbl.textContent = 'Quantity';

      const qtyBox = document.createElement('div');
      qtyBox.className = 'bag-qty';
      const qDec = document.createElement('button');
      qDec.type = 'button';
      qDec.textContent = '−';
      qDec.setAttribute('aria-label', 'Decrease quantity');
      qDec.addEventListener('click', () => {
        if (quantity > 1) {
          quantity -= 1;
          render();
        }
      });
      const qVal = document.createElement('span');
      qVal.textContent = String(quantity);
      const qInc = document.createElement('button');
      qInc.type = 'button';
      qInc.textContent = '+';
      qInc.setAttribute('aria-label', 'Increase quantity');
      qInc.addEventListener('click', () => {
        if (quantity < 10) {
          quantity += 1;
          render();
        }
      });
      qtyBox.append(qDec, qVal, qInc);
      qtyWrap.append(qtyLbl, qtyBox);

      const actions = document.createElement('div');
      actions.className = 'pd-actions';

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'pd-btn-primary';
      addBtn.textContent = `Add to bag — ${usdFormat.format(item.price * quantity)}`;
      addBtn.addEventListener('click', () => {
        add([{ id: v.id, quantity }]);
        productDialog.close();
      });

      const buyBtn = document.createElement('button');
      buyBtn.type = 'button';
      buyBtn.className = 'pd-btn-secondary';
      buyBtn.textContent = `Buy now — ${usdFormat.format(item.price * quantity)}`;
      buyBtn.addEventListener('click', () => {
        productDialog.close();
        openCheckout([{ id: v.id, quantity }]);
      });

      actions.append(addBtn, buyBtn);
      details.append(vendor, title, price, colorFs, sizeFs, qtyWrap, actions);
      layout.append(media, details);
      productBodyEl.appendChild(layout);
    };

    render();
    if (!productDialog.open) productDialog.showModal();
  }

  function openCollectionModal(initialFilter = 'all') {
    if (!collectionDialog || !collectionBodyEl || !collectionTitleEl) return;
    let filter = initialFilter;

    const render = () => {
      collectionTitleEl.textContent =
        filter === 'orbit'
          ? 'Nike Orbit — Footwear'
          : filter === 'rail'
          ? 'Hand Rail Pro — Apparel'
          : 'Runway Collection';

      collectionBodyEl.innerHTML = '';

      const filtersEl = document.createElement('div');
      filtersEl.className = 'col-filters';
      const tabs = [
        { id: 'all', label: 'All 8 pieces' },
        { id: 'orbit', label: 'Nike Orbit · Footwear' },
        { id: 'rail', label: 'Hand Rail Pro · Apparel' }
      ];
      for (const t of tabs) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'col-filter-btn';
        b.setAttribute('aria-pressed', filter === t.id ? 'true' : 'false');
        b.textContent = t.label;
        b.addEventListener('click', () => {
          filter = t.id;
          render();
        });
        filtersEl.appendChild(b);
      }

      const grid = document.createElement('div');
      grid.className = 'col-grid';

      const items = CATALOG.items.filter((it) => filter === 'all' || it.category === filter);
      for (const item of items) {
        let curColor = item.colors[0].name;
        let curSize = item.sizes[0];

        const card = document.createElement('div');
        card.className = 'col-card';

        const imgWrap = document.createElement('div');
        imgWrap.className = 'col-card-img';
        imgWrap.style.setProperty('--rw-swatch', item.colors[0].hex);
        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;
        img.loading = 'lazy';
        markBlurUpReady(img, imgWrap);
        imgWrap.appendChild(img);
        imgWrap.addEventListener('click', () => {
          collectionDialog.close();
          openProductModal(item.id, curSize, curColor);
        });

        const title = document.createElement('h3');
        title.className = 'col-card-title';
        title.textContent = item.name;

        const meta = document.createElement('div');
        meta.className = 'col-card-meta';
        const colLabel = document.createElement('span');
        colLabel.textContent = curColor;
        const priceSpan = document.createElement('span');
        priceSpan.textContent = usdFormat.format(item.price);
        meta.append(colLabel, priceSpan);

        const swRow = document.createElement('div');
        swRow.className = 'rw__swatch-dots';
        item.colors.forEach((c, idx) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'rw__swatch-btn' + (idx === 0 ? ' is-active' : '');
          dot.style.setProperty('--swatch-hex', c.hex);
          dot.setAttribute('aria-label', `${item.name} color ${c.name}`);
          dot.addEventListener('click', () => {
            curColor = c.name;
            colLabel.textContent = c.name;
            imgWrap.style.setProperty('--rw-swatch', c.hex);
            applyProductRecolor(img, item.image, c.hex, idx);
            swRow.querySelectorAll('.rw__swatch-btn').forEach((d, j) => {
              d.classList.toggle('is-active', j === idx);
            });
          });
          swRow.appendChild(dot);
        });

        const sizeSel = document.createElement('select');
        sizeSel.setAttribute('aria-label', `${item.name} ${item.optionLabel}`);
        sizeSel.style.minHeight = '36px';
        sizeSel.style.border = '1px solid #c8c8c8';
        sizeSel.style.padding = '0 10px';
        sizeSel.style.fontSize = '12px';
        sizeSel.style.background = '#fff';
        for (const s of item.sizes) {
          const opt = document.createElement('option');
          opt.value = s;
          opt.textContent = `${item.optionLabel}: ${s}`;
          sizeSel.appendChild(opt);
        }
        sizeSel.addEventListener('change', () => {
          curSize = sizeSel.value;
        });

        const btns = document.createElement('div');
        btns.className = 'col-card-actions';

        const addB = document.createElement('button');
        addB.type = 'button';
        addB.style.border = '1px solid #151413';
        addB.style.background = 'transparent';
        addB.style.color = '#151413';
        addB.textContent = 'Add to bag';
        addB.addEventListener('click', () => {
          const v = item.variants.find((vr) => vr.o[0] === curSize && vr.o[1] === curColor);
          if (v) add([{ id: v.id, quantity: 1 }]);
        });

        const buyB = document.createElement('button');
        buyB.type = 'button';
        buyB.style.border = '0';
        buyB.style.background = '#151413';
        buyB.style.color = '#fff';
        buyB.textContent = 'Buy now';
        buyB.addEventListener('click', () => {
          const v = item.variants.find((vr) => vr.o[0] === curSize && vr.o[1] === curColor);
          if (v) {
            collectionDialog.close();
            openCheckout([{ id: v.id, quantity: 1 }]);
          }
        });

        btns.append(addB, buyB);
        card.append(imgWrap, title, meta, swRow, sizeSel, btns);
        grid.appendChild(card);
      }

      collectionBodyEl.append(filtersEl, grid);
    };

    render();
    if (!collectionDialog.open) collectionDialog.showModal();
  }

  function openCheckout(directItems = null) {
    if (!checkoutDialog || !checkoutBodyEl) return;
    expressCheckoutItems = directItems;
    const targetEntries = directItems ? directItems : bag;
    const { valid } = computeTotals(targetEntries);
    if (valid.length === 0) {
      openBag('bag');
      return;
    }

    let deliveryMethod = 'standard';
    payMethod = 'card';

    const renderForm = () => {
      const summary = computeTotals(targetEntries);
      const shippingCost =
        deliveryMethod === 'express' ? 18 : summary.afterDiscount >= 250 ? 0 : 12;
      const grandTotal = summary.afterDiscount + shippingCost;

      checkoutBodyEl.innerHTML = '';
      const grid = document.createElement('div');
      grid.className = 'co-grid';

      const form = document.createElement('form');
      form.className = 'co-form';
      form.noValidate = true;

      form.innerHTML = `
        <div>
          <h3 class="co-section-title">1. Contact &amp; Shipping</h3>
          <div class="co-fields">
            <div class="co-field is-full">
              <label for="co-email">Email address</label>
              <input id="co-email" name="email" type="email" autocomplete="email" placeholder="alex@example.com" required />
            </div>
            <div class="co-field">
              <label for="co-name">Full name</label>
              <input id="co-name" name="fullName" type="text" autocomplete="name" placeholder="Alex Mercer" required />
            </div>
            <div class="co-field">
              <label for="co-phone">Phone</label>
              <input id="co-phone" name="phone" type="tel" autocomplete="tel" placeholder="+1 555 234 5678" required />
            </div>
            <div class="co-field is-full">
              <label for="co-address">Street address</label>
              <input id="co-address" name="address" type="text" autocomplete="street-address" placeholder="412 Mercer St, Apt 4B" required />
            </div>
            <div class="co-field">
              <label for="co-city">City</label>
              <input id="co-city" name="city" type="text" autocomplete="address-level2" placeholder="New York" required />
            </div>
            <div class="co-field">
              <label for="co-zip">Postal code</label>
              <input id="co-zip" name="postal" type="text" autocomplete="postal-code" placeholder="10013" required />
            </div>
          </div>
        </div>

        <div>
          <h3 class="co-section-title">2. Delivery</h3>
          <div class="co-fields">
            <div class="co-field is-full">
              <label for="co-delivery">Shipping method</label>
              <select id="co-delivery" name="delivery">
                <option value="standard" ${deliveryMethod === 'standard' ? 'selected' : ''}>
                  Standard Tracked (3–5 business days) — ${summary.afterDiscount >= 250 ? 'Free' : '$12.00'}
                </option>
                <option value="express" ${deliveryMethod === 'express' ? 'selected' : ''}>
                  Express Courier (1–2 business days) — $18.00
                </option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <h3 class="co-section-title">3. Payment</h3>
          <div class="co-pay-tabs" role="group" aria-label="Payment method">
            <button type="button" class="co-pay-tab" data-pay="card" aria-pressed="${payMethod === 'card'}">Card</button>
            <button type="button" class="co-pay-tab" data-pay="express" aria-pressed="${payMethod === 'express'}">Express Pay</button>
            <button type="button" class="co-pay-tab" data-pay="cod" aria-pressed="${payMethod === 'cod'}">Cash on Delivery</button>
          </div>
          <div id="co-pay-fields" class="co-fields"></div>
        </div>

        <p class="co-error" id="co-error" role="status" aria-live="polite"></p>
        <button type="submit" class="co-submit" id="co-submit">
          Complete order — ${usdFormat.format(grandTotal)}
        </button>
      `;

      const payFieldsEl = form.querySelector('#co-pay-fields');
      const renderPayFields = () => {
        if (!payFieldsEl) return;
        if (payMethod === 'card') {
          payFieldsEl.innerHTML = `
            <div class="co-field is-full">
              <label for="co-card">Card number</label>
              <input id="co-card" name="card" type="text" inputmode="numeric" maxlength="19" placeholder="4242 4242 4242 4242" required />
            </div>
            <div class="co-field">
              <label for="co-exp">Expiry (MM/YY)</label>
              <input id="co-exp" name="exp" type="text" inputmode="numeric" maxlength="5" placeholder="08/29" required />
            </div>
            <div class="co-field">
              <label for="co-cvc">CVC</label>
              <input id="co-cvc" name="cvc" type="text" inputmode="numeric" maxlength="4" placeholder="123" required />
            </div>
          `;
          const cardInp = payFieldsEl.querySelector('#co-card');
          if (cardInp) {
            cardInp.addEventListener('input', () => {
              const digits = cardInp.value.replace(/\D/g, '').slice(0, 16);
              cardInp.value = digits.replace(/(.{4})/g, '$1 ').trim();
            });
          }
          const expInp = payFieldsEl.querySelector('#co-exp');
          if (expInp) {
            expInp.addEventListener('input', () => {
              const digits = expInp.value.replace(/\D/g, '').slice(0, 4);
              expInp.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
            });
          }
        } else if (payMethod === 'express') {
          payFieldsEl.innerHTML = `
            <p class="bag-note" style="grid-column:1/-1;margin:0;">
              Instant one-tap authorization will process ${usdFormat.format(grandTotal)} upon confirmation.
            </p>
          `;
        } else {
          payFieldsEl.innerHTML = `
            <p class="bag-note" style="grid-column:1/-1;margin:0;">
              Pay ${usdFormat.format(grandTotal)} by card or cash when your courier arrives.
            </p>
          `;
        }
      };

      renderPayFields();

      form.querySelectorAll('[data-pay]').forEach((btn) => {
        btn.addEventListener('click', () => {
          payMethod = btn.dataset.pay;
          form.querySelectorAll('[data-pay]').forEach((b) => {
            b.setAttribute('aria-pressed', b.dataset.pay === payMethod ? 'true' : 'false');
          });
          renderPayFields();
        });
      });

      const delSelect = form.querySelector('#co-delivery');
      if (delSelect) {
        delSelect.addEventListener('change', () => {
          deliveryMethod = delSelect.value;
          const newShip = deliveryMethod === 'express' ? 18 : summary.afterDiscount >= 250 ? 0 : 12;
          const newTotal = summary.afterDiscount + newShip;
          const shipOut = checkoutBodyEl.querySelector('#co-ship-val');
          const totOut = checkoutBodyEl.querySelector('#co-tot-val');
          const subBtn = form.querySelector('#co-submit');
          if (shipOut) shipOut.textContent = newShip === 0 ? 'Free' : usdFormat.format(newShip);
          if (totOut) totOut.textContent = usdFormat.format(newTotal);
          if (subBtn) subBtn.textContent = `Complete order — ${usdFormat.format(newTotal)}`;
          if (payMethod !== 'card') renderPayFields();
        });
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const errEl = form.querySelector('#co-error');
        const fd = new FormData(form);
        const email = String(fd.get('email') || '').trim();
        const fullName = String(fd.get('fullName') || '').trim();
        const phone = String(fd.get('phone') || '').trim();
        const address = String(fd.get('address') || '').trim();
        const city = String(fd.get('city') || '').trim();
        const postal = String(fd.get('postal') || '').trim();

        if (!email.includes('@') || !fullName || !phone || !address || !city || !postal) {
          if (errEl) errEl.textContent = 'Please complete all contact and shipping address fields.';
          return;
        }

        if (payMethod === 'card') {
          const cardDigits = String(fd.get('card') || '').replace(/\D/g, '');
          const exp = String(fd.get('exp') || '').trim();
          const cvc = String(fd.get('cvc') || '').replace(/\D/g, '');
          if (cardDigits.length < 13 || !/^\d{2}\/\d{2}$/.test(exp) || cvc.length < 3) {
            if (errEl) errEl.textContent = 'Please enter a valid card number, expiry (MM/YY), and CVC.';
            return;
          }
        }

        const currentShip = deliveryMethod === 'express' ? 18 : summary.afterDiscount >= 250 ? 0 : 12;
        const finalTotal = summary.afterDiscount + currentShip;
        const orderNumber = `NK-${Math.floor(100000 + Math.random() * 900000)}`;
        const orderedItems = summary.valid.map((entry) => {
          const { item, variant } = byVariant.get(entry.id);
          return {
            name: item.name,
            color: variant.o[1],
            size: variant.o[0],
            quantity: entry.quantity,
            price: item.price
          };
        });

        const orderRecord = {
          orderNumber,
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          email,
          fullName,
          address: `${address}, ${city} ${postal}`,
          shippingLabel: deliveryMethod === 'express' ? 'Express Courier (1–2 days)' : 'Standard Tracked (3–5 days)',
          paymentLabel: payMethod === 'card' ? 'Card' : payMethod === 'express' ? 'Express Pay' : 'Cash on Delivery',
          items: orderedItems,
          subtotal: summary.subtotal,
          discount: summary.bundleDiscount,
          shipping: currentShip,
          total: finalTotal
        };

        orders.unshift(orderRecord);
        saveOrders();

        if (!expressCheckoutItems) {
          bag = [];
          saveBag();
          updateCounters();
          document.querySelectorAll('.rw__item.is-added').forEach((el) => el.classList.remove('is-added'));
          document.querySelectorAll('.rw__look-panel.is-complete').forEach((el) => el.classList.remove('is-complete'));
        }

        renderConfirmation(orderRecord);
      });

      // Summary sidebar
      const summaryAside = document.createElement('aside');
      summaryAside.className = 'co-summary';

      const sumTitle = document.createElement('h3');
      sumTitle.className = 'co-section-title';
      sumTitle.textContent = 'Order Summary';

      const list = document.createElement('div');
      list.className = 'co-summary-items';

      for (const entry of summary.valid) {
        const { item, variant } = byVariant.get(entry.id);
        const colorIdx = item.colors.findIndex((c) => c.name === variant.o[1]);
        const r = document.createElement('div');
        r.className = 'co-summary-item';
        r.style.setProperty('--rw-swatch', variant.hex || '#151413');
        r.innerHTML = `
          <img src="${item.image}" alt="" />
          <div>
            <div>${item.name} ×${entry.quantity}</div>
            <div class="co-summary-meta">${variant.o[1]} · Size ${variant.o[0]}</div>
          </div>
          <div>${usdFormat.format(item.price * entry.quantity)}</div>
        `;
        applyProductRecolor(r.querySelector('img'), item.image, variant.hex, Math.max(0, colorIdx));
        list.appendChild(r);
      }

      const totalsBox = document.createElement('div');
      totalsBox.className = 'bag-summary';
      totalsBox.style.borderTop = '1px solid #e4e4e4';
      totalsBox.innerHTML = `
        <div class="bag-summary-line"><span>Subtotal</span><span>${usdFormat.format(summary.subtotal)}</span></div>
        ${
          summary.bundleDiscount > 0
            ? `<div class="bag-summary-line is-discount"><span>10% Complete-the-Look Savings</span><span>−${usdFormat.format(summary.bundleDiscount)}</span></div>`
            : ''
        }
        <div class="bag-summary-line"><span>Shipping</span><span id="co-ship-val">${shippingCost === 0 ? 'Free' : usdFormat.format(shippingCost)}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:15px;font-weight:600;padding-top:8px;border-top:1px solid #e4e4e4;">
          <span>Total</span>
          <span id="co-tot-val">${usdFormat.format(grandTotal)}</span>
        </div>
      `;

      summaryAside.append(sumTitle, list, totalsBox);
      grid.append(form, summaryAside);
      checkoutBodyEl.appendChild(grid);
    };

    const renderConfirmation = (ord) => {
      checkoutBodyEl.innerHTML = '';
      const wrap = document.createElement('div');
      wrap.className = 'co-receipt';

      wrap.innerHTML = `
        <span class="co-receipt-badge">Order Confirmed · ${ord.date}</span>
        <h3 class="co-receipt-title">Thank you, ${ord.fullName}.</h3>
        <p class="bag-note" style="margin:0;">
          Order <strong>#${ord.orderNumber}</strong> is confirmed and preparing for dispatch. Confirmation details have been saved to your local Orders history.
        </p>
        <div class="co-receipt-box">
          <div><strong>Ship to:</strong> ${ord.address}</div>
          <div><strong>Delivery:</strong> ${ord.shippingLabel}</div>
          <div><strong>Payment:</strong> ${ord.paymentLabel}</div>
          <div><strong>Total paid:</strong> ${usdFormat.format(ord.total)}</div>
        </div>
        <div class="co-receipt-box">
          <strong>Items</strong>
          ${ord.items
            .map(
              (i) =>
                `<div style="display:flex;justify-content:space-between;"><span>${i.name} · ${i.color} · Size ${i.size} ×${i.quantity}</span><span>${usdFormat.format(i.price * i.quantity)}</span></div>`
            )
            .join('')}
        </div>
      `;

      const actRow = document.createElement('div');
      actRow.className = 'co-receipt-actions';

      const dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'pd-btn-secondary';
      dlBtn.textContent = 'Download receipt (.txt)';
      dlBtn.addEventListener('click', () => {
        const lines = [
          `RUNWAY ORDER RECEIPT — #${ord.orderNumber}`,
          `Date: ${ord.date}`,
          `Customer: ${ord.fullName} (${ord.email})`,
          `Shipping: ${ord.address} · ${ord.shippingLabel}`,
          `Payment: ${ord.paymentLabel}`,
          '',
          ...ord.items.map(
            (i) => `${i.name} · Color ${i.color} · Size ${i.size} · Qty ${i.quantity} — ${usdFormat.format(i.price * i.quantity)}`
          ),
          '',
          `Total: ${usdFormat.format(ord.total)}`
        ];
        const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `runway-receipt-${ord.orderNumber}.txt`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      });

      const doneBtn = document.createElement('button');
      doneBtn.type = 'button';
      doneBtn.className = 'pd-btn-primary';
      doneBtn.textContent = 'Continue shopping';
      doneBtn.addEventListener('click', () => checkoutDialog.close());

      actRow.append(dlBtn, doneBtn);
      wrap.appendChild(actRow);
      checkoutBodyEl.appendChild(wrap);
    };

    renderForm();
    if (!checkoutDialog.open) checkoutDialog.showModal();
  }

  // Wire header & dialog triggers
  if (openBagBtn) openBagBtn.addEventListener('click', () => openBag('bag'));
  if (closeBagBtn && bagDialog) closeBagBtn.addEventListener('click', () => bagDialog.close());
  if (closeProductBtn && productDialog) closeProductBtn.addEventListener('click', () => productDialog.close());
  if (closeCollectionBtn && collectionDialog) closeCollectionBtn.addEventListener('click', () => collectionDialog.close());
  if (closeCheckoutBtn && checkoutDialog) closeCheckoutBtn.addEventListener('click', () => checkoutDialog.close());

  setupBackdropClose(bagDialog);
  setupBackdropClose(productDialog);
  setupBackdropClose(collectionDialog);
  setupBackdropClose(checkoutDialog);

  bagTabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeBagTab = btn.dataset.bagTab || 'bag';
      renderBag();
    });
  });

  if (checkoutBagBtn) {
    checkoutBagBtn.addEventListener('click', () => {
      if (bagDialog) bagDialog.close();
      openCheckout(null);
    });
  }

  if (exportBagBtn) {
    exportBagBtn.addEventListener('click', () => {
      const { valid } = computeTotals(bag);
      if (valid.length === 0) return;

      const parts = [
        'RUNWAY — STYLING SHORTLIST',
        'Reference prices; checkout available directly inside the Runway storefront.',
        '',
        ...valid.map((entry) => {
          const { item, variant } = byVariant.get(entry.id);
          return `${item.name} · Color ${variant.o[1]} · Size ${variant.o[0]} · Quantity ${entry.quantity}\n${item.url}`;
        })
      ];

      const blob = new Blob([parts.join('\n\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'runway-outfit-shortlist.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  if (statusViewBtn) {
    statusViewBtn.addEventListener('click', () => {
      if (statusEl) statusEl.classList.remove('is-on');
      openBag('bag');
    });
  }

  if (statusCheckoutBtn) {
    statusCheckoutBtn.addEventListener('click', () => {
      if (statusEl) statusEl.classList.remove('is-on');
      openCheckout(null);
    });
  }

  // Header navigation triggers
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-nav');
      const runway = document.querySelector('runway-section');
      if (target === 'home' || target === 'runway') {
        if (bagDialog && bagDialog.open) bagDialog.close();
        if (productDialog && productDialog.open) productDialog.close();
        if (collectionDialog && collectionDialog.open) collectionDialog.close();
        if (checkoutDialog && checkoutDialog.open) checkoutDialog.close();
        if (target === 'home' && runway) {
          if (runway._searchInput && runway._searchInput.value) {
            runway._searchInput.value = '';
            runway._applySearchFilter('');
          }
          if (typeof runway._go === 'function') runway._go(0);
        }
      } else if (target === 'orbit') {
        openCollectionModal('orbit');
      } else if (target === 'rail') {
        openCollectionModal('rail');
      }
    });
  });

  updateCounters();

  return {
    add,
    openBag,
    openProductModal,
    openCollectionModal,
    openCheckout,
    byName,
    byItemId
  };
}

const stylingBag = createStoreController();

class RunwaySection extends HTMLElement {
  connectedCallback() {
    if (this._connected) return;
    this._connected = true;

    this._rmQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this._mobQuery = window.matchMedia('(max-width: 749px)');
    this._cursorQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    this._stage = this.querySelector('[data-rw-stage]');
    this._actors = this.querySelector('[data-rw-actors]');
    this._heroesEl = this.querySelector('[data-rw-heroes]');
    this._heroes = Array.from(this.querySelectorAll('[data-rw-hero]'));
    this._ticks = Array.from(this.querySelectorAll('[data-rw-tick]'));
    this._panels = Array.from(this.querySelectorAll('[data-rw-panel]'));
    this._piecesEl = this.querySelector('[data-rw-pieces]');
    this._liveEl = this.querySelector('[data-rw-live]');
    this._autoBtn = this.querySelector('[data-rw-auto]');
    this._cursorEl = this.querySelector('[data-rw-cursor]');
    this._panelEl = this.querySelector('.rw__panel');
    this._lbEl = this.querySelector('[data-rw-lb]');
    this._lbStage = this.querySelector('[data-rw-lb-stage]');
    this._lbKicker = this.querySelector('[data-rw-lb-kicker]');
    this._lbName = this.querySelector('[data-rw-lb-name]');
    this._searchInput = this.querySelector('[data-rw-search]');
    this._searchCountEl = this.querySelector('[data-rw-search-count]');
    this._searchClearBtn = this.querySelector('[data-rw-search-clear]');
    this._emptyEl = this.querySelector('[data-rw-empty]');
    this._emptyTextEl = this.querySelector('[data-rw-empty-text]');
    this._searchResetBtn = this.querySelector('[data-rw-search-reset]');

    this._n = 6;
    this._N = this._n * Math.ceil(8 / this._n);
    this._filtered = [0, 1, 2, 3, 4, 5];
    this._isFiltered = false;
    this._filterPos = 0;
    this._K = 95;
    this._C = 2 * Math.sqrt(this._K);

    this._index = 0;
    this._target = 0;
    this._startOffset = this._reducedMotion() ? 0 : 1.15;
    this._cur = -this._startOffset;
    this._vel = 0;
    this._still = false;

    this._visible = true;
    this._playing = false;
    this._engaged = false;
    this._panelHover = false;
    this._zoomed = false;
    this._dragging = false;
    this._suppressClickUntil = 0;

    this._rafId = 0;
    this._lastFrame = 0;
    this._autoTimer = 0;
    this._resizeTimer = 0;
    this._lbEmptyTimer = 0;
    this._wheelLockTimer = 0;
    this._wheelAcc = 0;
    this._wheelLocked = false;

    this._vh = window.innerHeight;
    this._lastWinW = window.innerWidth;
    this._W = 0;
    this._H = 0;
    this._mode = this._isMobile() ? 'classic' : 'ring';
    this._fs = 1;
    this._unit = 200;

    this._sheetHost = null;
    this._activeSheetCard = null;
    this._lastPlusBtn = null;
    this._cardVariants = new WeakMap();

    this._buildClones();
    this._initBodies();
    this._enrichCardColorAndBuy();
    this._initCardPickers();
    this._decodeAllImages();
    this._probeFeet();
    this._setupCursor();
    this._initSearch();

    // Intro reveal
    this.classList.add('rw--js');
    if (this._reducedMotion()) {
      this._cur = 0;
      this._still = true;
      this.classList.add('rw--still', 'is-revealed');
    } else {
      this._revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  this.classList.add('is-revealed');
                });
              });
              if (this._revealObserver) {
                this._revealObserver.disconnect();
                this._revealObserver = null;
              }
              break;
            }
          }
        },
        { threshold: 0, rootMargin: '0px 0px -22% 0px' }
      );
      this._revealObserver.observe(this);
    }

    // Visibility observer
    this._visObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          this._visible = entry.isIntersecting;
          if (this._visible && !document.hidden) {
            this._kick();
            if (this._playing) this._restartAutoBar();
          }
        }
      },
      { threshold: 0 }
    );
    this._visObserver.observe(this);

    // Stage ResizeObserver
    if (this._stage && typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver(() => this._measure());
      this._resizeObserver.observe(this._stage);
    }

    this._bindEvents();
    this._measure();
    this._setIndex(0, true);
    this._renderAll();
    this._kick();

    if (this.dataset.autoplay === 'true' && !this._reducedMotion()) {
      this._play(true);
    }
  }

  disconnectedCallback() {
    window.cancelAnimationFrame(this._rafId);
    window.cancelAnimationFrame(this._cursorRafId);
    window.clearTimeout(this._autoTimer);
    window.clearTimeout(this._resizeTimer);
    window.clearTimeout(this._lbEmptyTimer);
    window.clearTimeout(this._wheelLockTimer);

    if (this._revealObserver) this._revealObserver.disconnect();
    if (this._visObserver) this._visObserver.disconnect();
    if (this._resizeObserver) this._resizeObserver.disconnect();

    window.removeEventListener('resize', this._onWindowResize);
    window.removeEventListener('pointermove', this._onWindowPointerMove);
    window.removeEventListener('pointerup', this._onWindowPointerUp);
    window.removeEventListener('pointercancel', this._onWindowPointerUp);
    document.removeEventListener('visibilitychange', this._onVisChange);

    this._dockAllPickers();
    if (this._sheetHost) {
      this._sheetHost.remove();
      this._sheetHost = null;
    }
    this._connected = false;
  }

  _reducedMotion() {
    return this._rmQuery && this._rmQuery.matches;
  }

  _isMobile() {
    return this._mobQuery ? this._mobQuery.matches : window.innerWidth <= 749;
  }

  _wrapN(v) {
    return ((v % this._N) + this._N) % this._N;
  }

  _wrapSigned(phi) {
    const twoPi = 2 * Math.PI;
    let p = ((phi % twoPi) + twoPi) % twoPi;
    if (p > Math.PI) p -= twoPi;
    return p;
  }

  _buildClones() {
    if (!this._actors) return;
    const originals = Array.from(this._actors.querySelectorAll('[data-rw-model]'));
    for (let i = 0; i < originals.length; i++) {
      const clone = originals[i].cloneNode(true);
      const cloneIdx = originals.length + i;
      clone.dataset.index = String(cloneIdx);
      clone.setAttribute('data-rw-clone', '');
      clone.setAttribute('aria-hidden', 'true');
      const img = clone.querySelector('img[data-model-image]');
      if (img) {
        img.loading = 'lazy';
        img.removeAttribute('fetchpriority');
      }
      const hit = clone.querySelector('[data-rw-go]');
      if (hit) {
        hit.dataset.rwGo = String(cloneIdx);
        hit.tabIndex = -1;
      }
      this._actors.appendChild(clone);
    }
  }

  _initBodies() {
    const els = Array.from(this._actors.querySelectorAll('[data-rw-model]'));
    this._bodies = els.map((el, a) => ({
      a,
      el,
      hit: el.querySelector('[data-rw-go]'),
      art: el.querySelector('.rw__art'),
      w: 0,
      x: a + this._startOffset,
      g: a + this._startOffset,
      vel: 0,
      goal: a,
      from: a,
      trip: false,
      lastBlur: ''
    }));
  }

  _enrichCardColorAndBuy() {
    const cards = this.querySelectorAll('.rw__item');
    cards.forEach((card) => {
      const title = card.dataset.title;
      const item = stylingBag.byName.get(title);
      if (!item) return;

      card.dataset.productId = item.id;
      card.style.setProperty('--rw-swatch', item.colors[0].hex);

      // Update thumbnail & name links to open quick-buy modal instead of leaving page
      const mediaLink = card.querySelector('.rw__media');
      const nameLink = card.querySelector('.rw__name');
      if (mediaLink) mediaLink.setAttribute('data-rw-product', item.id);
      if (nameLink) nameLink.setAttribute('data-rw-product', item.id);

      // Add compact interactive color swatches right inside .rw__info
      const infoEl = card.querySelector('.rw__info');
      if (infoEl && !infoEl.querySelector('.rw__swatches')) {
        const swWrap = document.createElement('div');
        swWrap.className = 'rw__swatches';

        const dots = document.createElement('div');
        dots.className = 'rw__swatch-dots';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'rw__swatch-name';
        nameSpan.textContent = item.colors[0].name;

        item.colors.forEach((col, cIdx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'rw__swatch-btn' + (cIdx === 0 ? ' is-active' : '');
          btn.style.setProperty('--swatch-hex', col.hex);
          btn.setAttribute('aria-label', `${item.name} color: ${col.name}`);
          btn.dataset.rwSwatch = col.name;
          btn.dataset.swatchHex = col.hex;
          dots.appendChild(btn);
        });

        swWrap.append(dots, nameSpan);
        infoEl.appendChild(swWrap);
      }

      // Enrich picker with Color fieldset + Buy now button + full multi-option variants
      const picker = card.querySelector('[data-rw-picker]');
      if (picker) {
        const sizeFs = picker.querySelector('.rw__opt');
        if (sizeFs && !picker.querySelector('[data-rw-color-opt]')) {
          const colorFs = document.createElement('fieldset');
          colorFs.className = 'rw__opt';
          colorFs.setAttribute('data-rw-color-opt', '');

          const legend = document.createElement('legend');
          legend.className = 'rw__opt-name';
          legend.textContent = 'Color';

          const vals = document.createElement('div');
          vals.className = 'rw__opt-vals';

          const baseName = picker.id.replace('Picker-', 'Opt-') + '-color';
          item.colors.forEach((col, cIdx) => {
            const lbl = document.createElement('label');
            lbl.className = 'rw__pill';

            const inp = document.createElement('input');
            inp.type = 'radio';
            inp.name = baseName;
            inp.value = col.name;
            inp.setAttribute('data-rw-option', '1');
            if (cIdx === 0) inp.checked = true;

            const span = document.createElement('span');
            span.className = 'rw__pill-label';
            const dot = document.createElement('span');
            dot.className = 'rw__pill-dot';
            dot.style.setProperty('--pill-hex', col.hex);
            span.append(dot, document.createTextNode(col.name));

            lbl.append(inp, span);
            vals.appendChild(lbl);
          });

          colorFs.append(legend, vals);
          picker.insertBefore(colorFs, sizeFs);
        }

        const confirmBtn = picker.querySelector('[data-rw-confirm]');
        if (confirmBtn && !picker.querySelector('.rw__picker-actions')) {
          const actions = document.createElement('div');
          actions.className = 'rw__picker-actions';

          const buyNowBtn = document.createElement('button');
          buyNowBtn.type = 'button';
          buyNowBtn.className = 'rw__buy-now';
          buyNowBtn.setAttribute('data-rw-buy-now', '');
          buyNowBtn.textContent = 'Buy now';

          confirmBtn.parentNode.insertBefore(actions, confirmBtn);
          actions.append(confirmBtn, buyNowBtn);
        }

        const script = picker.querySelector('script[data-rw-variants]');
        if (script) {
          script.textContent = JSON.stringify(item.variants);
        }
      }
    });
  }

  _decodeAllImages() {
    this.querySelectorAll('img[data-model-image]').forEach((img) => {
      if (!img.dataset.origSrc) {
        img.dataset.origSrc = img.getAttribute('src') || img.src;
      }
      if (!img.dataset.origSrcset && img.hasAttribute('srcset')) {
        img.dataset.origSrcset = img.getAttribute('srcset') || '';
      }
      markBlurUpReady(img, img.closest('.rw__figure'));
    });

    this.querySelectorAll('.rw__media img').forEach((img) => {
      markBlurUpReady(img, img.closest('.rw__media'));
    });

    this.querySelectorAll('.rw__picker-head img').forEach((img) => {
      markBlurUpReady(img, null);
    });
  }

  _setModelImgSrc(img, nextUrl) {
    if (!img) return;
    const origSrc = img.dataset.origSrc || img.getAttribute('src') || '';
    const origSrcset = img.dataset.origSrcset || '';
    if (!nextUrl || nextUrl === origSrc) {
      if (img.getAttribute('src') !== origSrc) img.src = origSrc;
      if (origSrcset && img.getAttribute('srcset') !== origSrcset) {
        img.setAttribute('srcset', origSrcset);
      }
    } else {
      img.removeAttribute('srcset');
      if (img.getAttribute('src') !== nextUrl) img.src = nextUrl;
    }
    markBlurUpReady(img, img.closest('.rw__figure'));
  }

  async _updateLookOutfitColor(card) {
    const panel = card ? card.closest('[data-rw-panel]') : null;
    if (!panel) return;
    const lookIdx = Number(panel.dataset.rwPanel);
    if (!Number.isFinite(lookIdx)) return;

    const hero = this._heroes[lookIdx];
    if (!hero) return;

    const baseSrc = hero.dataset.probe || hero.querySelector('img[data-model-image]')?.dataset.origSrc;
    if (!baseSrc) return;

    const cards = Array.from(panel.querySelectorAll('.rw__item'));
    const layers = cards
      .map((c) => {
        const item = stylingBag.byItemId.get(c.dataset.productId);
        if (!item) return null;
        const p = c._pickerEl || c.querySelector('[data-rw-picker]');
        const colorName = p?.querySelector('input[data-rw-option="1"]:checked')?.value || item.colors[0].name;
        const colorIdx = Math.max(0, item.colors.findIndex((col) => col.name === colorName));
        const colObj = item.colors[colorIdx] || item.colors[0];
        let zone = 'outerwear';
        if (item.category === 'orbit') zone = 'shoes';
        else if (item.id === 'tshirt') zone = 'tee';
        return {
          zone,
          hex: colObj.hex,
          colorIndex: colorIdx
        };
      })
      .filter(Boolean);

    const reqToken = layers.map((l) => `${l.zone}:${l.colorIndex}:${l.hex}`).join('|');
    hero.dataset.outfitColorReq = reqToken;

    const outUrl = await getRecoloredOutfitUrl(baseSrc, layers);
    if (hero.dataset.outfitColorReq !== reqToken) return;

    const heroImg = hero.querySelector('img[data-model-image]');
    if (heroImg) {
      this._setModelImgSrc(heroImg, outUrl === baseSrc ? '' : outUrl);
    }

    for (const b of this._bodies) {
      if (b.a % this._n === lookIdx) {
        const bImg = b.el.querySelector('img[data-model-image]');
        if (bImg) this._setModelImgSrc(bImg, outUrl === baseSrc ? '' : outUrl);
      }
    }

    if (this._zoomed && this._index === lookIdx && this._lbStage) {
      const lbImg = this._lbStage.querySelector('.rw__lb-model img');
      if (lbImg) {
        this._setModelImgSrc(lbImg, outUrl === baseSrc ? heroImg?.dataset.origSrc || '' : outUrl);
      }
    }
  }

  _probeFeet() {
    this._heroes.forEach((hero, lookIndex) => {
      const url = hero.dataset.probe;
      if (!url) return;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const w = 48;
          const h = Math.max(1, Math.round((48 * img.naturalHeight) / Math.max(1, img.naturalWidth)));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          if (!ctx) return;
          ctx.drawImage(img, 0, 0, w, h);
          const data = ctx.getImageData(0, 0, w, h).data;
          let lastRow = h - 1;
          outer: for (let y = h - 1; y >= 0; y--) {
            for (let x = 0; x < w; x++) {
              if (data[(y * w + x) * 4 + 3] > 40) {
                lastRow = y;
                break outer;
              }
            }
          }
          const foot = clamp((h - 1 - lastRow) / h, 0, 0.4);
          const val = foot.toFixed(4);
          hero.style.setProperty('--rw-foot', val);
          for (const b of this._bodies) {
            if (b.a % this._n === lookIndex) {
              b.el.style.setProperty('--rw-foot', val);
            }
          }
        } catch {
          // Tainted canvas or CORS error: keep 0 silently
        }
      };
      img.src = url;
    });
  }

  _initCardPickers() {
    const cards = this.querySelectorAll('.rw__item');
    cards.forEach((card) => {
      const script = card.querySelector('script[data-rw-variants]');
      if (!script) return;
      try {
        const variants = JSON.parse(script.textContent || '[]');
        this._cardVariants.set(card, variants);
        this._syncCardOptions(card, false);
      } catch {
        this._cardVariants.set(card, []);
      }
    });
  }

  _syncCardOptions(card, isUserChange) {
    const variants = this._cardVariants.get(card) || [];
    const picker = card._pickerEl || card.querySelector('[data-rw-picker]');
    if (!picker) return;

    // Sort fieldsets by data-rw-option index (0 = size, 1 = color)
    const fieldsets = Array.from(picker.querySelectorAll('.rw__opt')).sort((a, b) => {
      const ia = Number(a.querySelector('input[type="radio"]')?.dataset.rwOption ?? 0);
      const ib = Number(b.querySelector('input[type="radio"]')?.dataset.rwOption ?? 0);
      return ia - ib;
    });

    const selectedValues = fieldsets.map((fs) => {
      const checked = fs.querySelector('input[type="radio"]:checked');
      return checked ? checked.value : '';
    });

    fieldsets.forEach((fs, optIdx) => {
      const pills = Array.from(fs.querySelectorAll('.rw__pill'));
      pills.forEach((pill) => {
        const radio = pill.querySelector('input[type="radio"]');
        if (!radio) return;
        const val = radio.value;
        const available = variants.some(
          (v) =>
            v.a &&
            v.o[optIdx] === val &&
            selectedValues.every((sv, otherIdx) => otherIdx === optIdx || v.o[otherIdx] === sv)
        );
        pill.classList.toggle('is-unavailable', !available);
      });
    });

    const match = variants.find(
      (v) => v.o.length === selectedValues.length && v.o.every((val, i) => val === selectedValues[i])
    );

    // Sync row swatch dots, visual product thumbnail & model outfit tint when color changes
    const selectedColor = selectedValues[1];
    if (selectedColor) {
      const swatchName = card.querySelector('.rw__swatch-name');
      if (swatchName) swatchName.textContent = selectedColor;
      card.querySelectorAll('.rw__swatch-btn').forEach((btn) => {
        const active = btn.dataset.rwSwatch === selectedColor;
        btn.classList.toggle('is-active', active);
        if (active && btn.dataset.swatchHex) {
          card.style.setProperty('--rw-swatch', btn.dataset.swatchHex);
          picker.style.setProperty('--rw-swatch', btn.dataset.swatchHex);
        }
      });

      const item = stylingBag.byItemId.get(card.dataset.productId);
      if (item) {
        const colorIdx = Math.max(0, item.colors.findIndex((c) => c.name === selectedColor));
        const colObj = item.colors[colorIdx] || item.colors[0];
        applyProductRecolor(card.querySelector('.rw__media img'), item.image, colObj.hex, colorIdx);
        applyProductRecolor(picker.querySelector('.rw__picker-head img'), item.image, colObj.hex, colorIdx);
      }
      if (isUserChange) {
        this._updateLookOutfitColor(card);
      }
    }

    const confirmBtn = picker.querySelector('[data-rw-confirm]');
    const buyNowBtn = picker.querySelector('[data-rw-buy-now]');
    const confirmLabel = picker.querySelector('[data-rw-confirm-label]');

    if (match && match.a) {
      card.dataset.selected = String(match.id);
      if (confirmBtn) confirmBtn.disabled = false;
      if (buyNowBtn) buyNowBtn.disabled = false;
      if (confirmLabel) confirmLabel.textContent = confirmLabel.dataset.add || 'Add to bag';
    } else {
      delete card.dataset.selected;
      if (confirmBtn) confirmBtn.disabled = true;
      if (buyNowBtn) buyNowBtn.disabled = true;
      if (confirmLabel) confirmLabel.textContent = this.dataset.msgSoldout || 'Sold out';
    }

    if (isUserChange) {
      card.dataset.touched = '1';
    }
  }

  _setupCursor() {
    if (!this._cursorEl || !this._stage) return;
    if (!this._cursorQuery.matches) {
      this._cursorEl.remove();
      this._cursorEl = null;
      return;
    }

    this.classList.add('rw--cursor');
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let hasEntered = false;
    this._cursorRafId = 0;

    const tickCursor = () => {
      const factor = this._reducedMotion() ? 1 : 0.18;
      cx += (tx - cx) * factor;
      cy += (ty - cy) * factor;
      this._cursorEl.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;

      if (Math.hypot(tx - cx, ty - cy) >= 0.2) {
        this._cursorRafId = requestAnimationFrame(tickCursor);
      } else {
        cx = tx;
        cy = ty;
        this._cursorEl.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
        this._cursorRafId = 0;
      }
    };

    this._stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = this._stage.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;

      if (!hasEntered) {
        hasEntered = true;
        cx = tx;
        cy = ty;
        this._cursorEl.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      }

      this._cursorEl.classList.add('is-on');

      const t = e.target;
      const isLink = !this._dragging && t instanceof Element && Boolean(t.closest('.rw__pin, .rw__hit'));
      const isView = !this._dragging && !isLink && t instanceof Element && Boolean(t.closest('.rw__zoom'));
      this._cursorEl.classList.toggle('is-link', isLink);
      this._cursorEl.classList.toggle('is-view', isView);

      if (!this._cursorRafId) {
        this._cursorRafId = requestAnimationFrame(tickCursor);
      }
    });

    this._stage.addEventListener('pointerleave', () => {
      hasEntered = false;
      this._cursorEl.classList.remove('is-on', 'is-link', 'is-view');
    });
  }

  _bindEvents() {
    this._onWindowResize = () => {
      window.clearTimeout(this._resizeTimer);
      this._resizeTimer = window.setTimeout(() => this._measure(), 120);
    };
    window.addEventListener('resize', this._onWindowResize);

    this._onVisChange = () => {
      if (!document.hidden && this._visible) {
        this._lastFrame = 0;
        this._kick();
        if (this._playing) this._restartAutoBar();
      }
    };
    document.addEventListener('visibilitychange', this._onVisChange);

    // Drag / swipe
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let startTarget = 0;
    let gestureAbandoned = false;
    let samples = [];

    this._stage.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (this._zoomed || (this._isFiltered && this._filtered.length === 0)) return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      startTarget = this._target;
      gestureAbandoned = false;
      samples = [{ x: e.clientX, time: performance.now() }];
    });

    this._onWindowPointerMove = (e) => {
      if (pointerId === null || e.pointerId !== pointerId || gestureAbandoned) return;
      if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
        finishDrag(e);
        return;
      }

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!this._dragging) {
        if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
          gestureAbandoned = true;
          pointerId = null;
          return;
        }
        if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
          this._dragging = true;
          this.classList.add('is-dragging');
          this._setStill(false);
          try {
            this._stage.setPointerCapture(e.pointerId);
          } catch {
            // Ignore
          }
        } else {
          return;
        }
      }

      samples.push({ x: e.clientX, time: performance.now() });
      if (samples.length > 6) samples.shift();

      this._target = startTarget - dx / Math.max(1, this._unit);
      this._kick();
    };

    const finishDrag = (e) => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      const wasDragging = this._dragging;
      const dx = e.clientX - startX;

      pointerId = null;
      this._dragging = false;
      this.classList.remove('is-dragging');

      if (!wasDragging) return;

      this._suppressClickUntil = performance.now() + 60;

      try {
        if (this._stage.hasPointerCapture(e.pointerId)) {
          this._stage.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }

      const first = samples[0];
      const last = samples[samples.length - 1];
      const dt = last && first ? last.time - first.time : 0;
      const vx = dt > 4 ? (last.x - first.x) / dt : 0;
      const sign = -1;
      const from = Math.round(startTarget);

      if (this._isFiltered) {
        const M = this._filtered.length;
        if (M <= 1) {
          this._moveTo(0);
        } else if (M === 2) {
          const nextPos = Math.abs(dx) > 25 || Math.abs(vx) > 0.25 ? clamp(from + (dx < 0 ? 1 : -1), 0, 1) : clamp(from, 0, 1);
          this._moveTo(nextPos);
        } else {
          let i = Math.round(this._target + (sign * vx * 160) / Math.max(1, this._unit));
          if (i === from && Math.abs(vx) > 0.3) {
            i += sign * vx > 0 ? 1 : -1;
          }
          i = clamp(i, from - 2, from + 2);
          this._moveTo(i);
        }
      } else if (this._isMobile()) {
        if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
          this._moveTo(from + sign * (dx > 0 ? 1 : -1));
        } else {
          this._moveTo(from);
        }
      } else {
        let i = Math.round(this._target + (sign * vx * 160) / Math.max(1, this._unit));
        if (i === from && Math.abs(vx) > 0.3) {
          i += sign * vx > 0 ? 1 : -1;
        }
        i = clamp(i, from - 2, from + 2);
        this._moveTo(i);
      }
    };

    this._onWindowPointerUp = finishDrag;
    window.addEventListener('pointermove', this._onWindowPointerMove);
    window.addEventListener('pointerup', this._onWindowPointerUp);
    window.addEventListener('pointercancel', this._onWindowPointerUp);

    // Trackpad horizontal wheel
    this._stage.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        if (this._wheelLocked) return;
        this._wheelAcc += e.deltaX;
        if (Math.abs(this._wheelAcc) > 45) {
          if (this._wheelAcc > 0) this._next();
          else this._prev();
          this._wheelAcc = 0;
          this._wheelLocked = true;
          window.clearTimeout(this._wheelLockTimer);
          this._wheelLockTimer = window.setTimeout(() => {
            this._wheelLocked = false;
            this._wheelAcc = 0;
          }, 520);
        }
      },
      { passive: false }
    );

    // Stage arrow keys
    this._stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        this._next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this._prev();
      }
    });

    // Escape anywhere in section
    this.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this._activeSheetCard) {
          e.preventDefault();
          this._closeSheet(true);
        } else if (this._zoomed) {
          e.preventDefault();
          this._closeZoom();
        }
      }
    });

    // Capture-phase click suppression after drag
    this.addEventListener(
      'click',
      (e) => {
        if (performance.now() < this._suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true
    );

    // Delegated click handler
    this.addEventListener('click', (e) => this._handleClick(e));

    // Delegated change handler inside panel
    this.addEventListener('change', (e) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (this._panelEl && this._panelEl.contains(target)) {
        this._engage();
      }
      const card = target.closest('.rw__item');
      if (card) {
        this._syncCardOptions(card, true);
      }
    });

    // Panel hover pauses autoplay timer
    if (this._panelEl) {
      this._panelEl.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') {
          this._panelHover = true;
        }
      });
      this._panelEl.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse') {
          this._panelHover = false;
          if (this._playing) this._restartAutoBar();
        }
      });

      this._panelEl.addEventListener('click', (e) => {
        const t = e.target;
        if (t instanceof Element && t.closest('button, a, input, select, label')) {
          this._engage();
        }
      });

      // Hot-linking panel row hover (mouse only)
      this._panelEl.addEventListener('pointerover', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target instanceof Element ? e.target.closest('.rw__item[data-rw-card]') : null;
        if (!card) return;
        this._hot(card.dataset.rwCard, false);
      });

      this._panelEl.addEventListener('pointerout', (e) => {
        if (e.pointerType !== 'mouse') return;
        const card = e.target instanceof Element ? e.target.closest('.rw__item[data-rw-card]') : null;
        if (!card) return;
        const rel = e.relatedTarget;
        if (rel instanceof Node && card.contains(rel)) return;
        this._clearHot();
      });
    }
  }

  _handleClick(e) {
    const target = e.target;
    if (!(target instanceof Element)) return;

    // 0. Product quick-buy modal (thumbnail or title click)
    const prodTrigger = target.closest('[data-rw-product]');
    if (prodTrigger) {
      e.preventDefault();
      this._engage();
      const card = prodTrigger.closest('.rw__item');
      const picker = card && (card._pickerEl || card.querySelector('[data-rw-picker]'));
      const curSize = picker?.querySelector('input[data-rw-option="0"]:checked')?.value;
      const curColor = picker?.querySelector('input[data-rw-option="1"]:checked')?.value;
      stylingBag.openProductModal(prodTrigger.dataset.rwProduct, curSize, curColor);
      return;
    }

    // 0b. Inline swatch button on row
    const swatchBtn = target.closest('[data-rw-swatch]');
    if (swatchBtn) {
      this._engage();
      const card = swatchBtn.closest('.rw__item');
      const picker = card && (card._pickerEl || card.querySelector('[data-rw-picker]'));
      const radio = picker?.querySelector(`input[data-rw-option="1"][value="${CSS.escape(swatchBtn.dataset.rwSwatch)}"]`);
      if (radio) {
        radio.checked = true;
        this._syncCardOptions(card, true);
      }
      return;
    }

    // 1. pick-close
    if (target.closest('[data-rw-pick-close]')) {
      this._closeSheet(true);
      return;
    }

    // 2. popup close button
    if (target.closest('[data-rw-zoom-close]')) {
      this._closeZoom();
      return;
    }

    // 2b. popup quick-shop card close or buttons
    if (target.closest('.rw__lb-shop')) {
      return;
    }

    // 3. click on popup backdrop or popup stage beside the model
    if (this._zoomed) {
      const inLb = target.closest('[data-rw-lb]');
      const inModel = target.closest('.rw__lb-model');
      const inTop = target.closest('.rw__lb-top');
      if (inLb && !inModel && !inTop) {
        this._closeZoom();
        return;
      }
    }

    // 4. [data-rw-zoom] opens popup
    if (target.closest('[data-rw-zoom]')) {
      this._openZoom();
      return;
    }

    // 5. next
    if (target.closest('[data-rw-next]')) {
      this._next();
      return;
    }

    // 6. prev
    if (target.closest('[data-rw-prev]')) {
      this._prev();
      return;
    }

    // 7. tick
    const tick = target.closest('[data-rw-tick]');
    if (tick) {
      this._go(Number(tick.dataset.rwTick));
      return;
    }

    // 8. autoplay toggle
    if (target.closest('[data-rw-auto]')) {
      if (!this._playing) this._engaged = false;
      this._play(!this._playing);
      return;
    }

    // 9. pin
    const pin = target.closest('[data-rw-pin]');
    if (pin) {
      this._engage();
      this._hot(pin.dataset.rwPin, true);
      if (this._zoomed) {
        this._showLightboxShopCard(pin.dataset.rwPin);
      }
      return;
    }

    // 10. queue body [data-rw-go]
    const goEl = target.closest('[data-rw-go]');
    if (goEl) {
      const a = Number(goEl.dataset.rwGo);
      const k = this._rankOfBody(a);
      if (k === 0) {
        this._openZoom();
      } else if (this._isFiltered) {
        this._go(a % this._n);
      } else if (Math.abs(k) < 6) {
        this._moveTo(Math.round(this._target) + k);
      }
      return;
    }

    // 11. size/color buy now
    const buyNowBtn = target.closest('[data-rw-buy-now]');
    if (buyNowBtn) {
      const card = this._cardFromElement(buyNowBtn);
      if (card) {
        this._syncCardOptions(card, true);
        const variantId = Number(card.dataset.selected);
        if (Number.isSafeInteger(variantId)) {
          this._closePicker(card, false);
          stylingBag.openCheckout([{ id: variantId, quantity: 1 }]);
        }
      }
      return;
    }

    // 11b. size/color confirm add to bag
    const confirmBtn = target.closest('[data-rw-confirm]');
    if (confirmBtn) {
      const card = this._cardFromElement(confirmBtn);
      if (card) this._confirmCard(card);
      return;
    }

    // 12. plus button
    const addBtn = target.closest('[data-rw-add]');
    if (addBtn) {
      const card = addBtn.closest('.rw__item');
      if (card) this._togglePicker(card, addBtn);
      return;
    }

    // 13. add full look
    const allBtn = target.closest('[data-rw-all]');
    if (allBtn) {
      const panel = allBtn.closest('[data-rw-panel]');
      if (panel) this._addFullLook(panel, allBtn);
    }
  }

  _showLightboxShopCard(pinNum) {
    if (!this._lbEl) return;
    const old = this._lbEl.querySelector('.rw__lb-shop');
    if (old) old.remove();

    const panel = this._panels[this._index];
    const card = panel ? panel.querySelector(`.rw__item[data-rw-card="${pinNum}"]`) : null;
    const item = card ? stylingBag.byItemId.get(card.dataset.productId) : null;
    if (!item) return;

    const picker = card._pickerEl || card.querySelector('[data-rw-picker]');
    let curSize = picker?.querySelector('input[data-rw-option="0"]:checked')?.value || item.sizes[0];
    let curColor = picker?.querySelector('input[data-rw-option="1"]:checked')?.value || item.colors[0].name;

    const box = document.createElement('div');
    box.className = 'rw__lb-shop';

    const renderBox = () => {
      const colIndex = Math.max(0, item.colors.findIndex((c) => c.name === curColor));
      const colObj = item.colors[colIndex] || item.colors[0];
      const v = item.variants.find((vr) => vr.o[0] === curSize && vr.o[1] === curColor) || item.variants[0];
      box.innerHTML = '';

      const head = document.createElement('div');
      head.className = 'rw__lb-shop-head';
      head.style.setProperty('--rw-swatch', colObj.hex);
      head.innerHTML = `
        <img src="${item.image}" alt="" />
        <div>
          <h4 class="rw__lb-shop-title">${item.name}</h4>
          <p class="rw__lb-shop-price">${usdFormat.format(item.price)} · ${curColor}</p>
        </div>
      `;
      applyProductRecolor(head.querySelector('img'), item.image, colObj.hex, colIndex);

      const xBtn = document.createElement('button');
      xBtn.type = 'button';
      xBtn.className = 'rw__lb-shop-x';
      xBtn.setAttribute('aria-label', 'Dismiss quick shop');
      xBtn.textContent = '×';
      xBtn.addEventListener('click', () => box.remove());
      head.appendChild(xBtn);

      const swRow = document.createElement('div');
      swRow.className = 'rw__swatch-dots';
      item.colors.forEach((c) => {
        const d = document.createElement('button');
        d.type = 'button';
        d.className = 'rw__swatch-btn' + (c.name === curColor ? ' is-active' : '');
        d.style.setProperty('--swatch-hex', c.hex);
        d.setAttribute('aria-label', `Color ${c.name}`);
        d.addEventListener('click', () => {
          curColor = c.name;
          const r = picker?.querySelector(`input[data-rw-option="1"][value="${CSS.escape(curColor)}"]`);
          if (r) {
            r.checked = true;
            this._syncCardOptions(card, true);
          }
          renderBox();
        });
        swRow.appendChild(d);
      });

      const sizeRow = document.createElement('div');
      sizeRow.className = 'rw__opt-vals';
      item.sizes.forEach((s) => {
        const lbl = document.createElement('label');
        lbl.className = 'rw__pill';
        const inp = document.createElement('input');
        inp.type = 'radio';
        inp.name = 'lb-shop-size';
        inp.value = s;
        inp.checked = s === curSize;
        inp.addEventListener('change', () => {
          curSize = s;
          const r = picker?.querySelector(`input[data-rw-option="0"][value="${CSS.escape(curSize)}"]`);
          if (r) {
            r.checked = true;
            this._syncCardOptions(card, true);
          }
          renderBox();
        });
        const sp = document.createElement('span');
        sp.className = 'rw__pill-label';
        sp.style.minHeight = '32px';
        sp.style.minWidth = '36px';
        sp.style.padding = '0 10px';
        sp.textContent = s;
        lbl.append(inp, sp);
        sizeRow.appendChild(lbl);
      });

      const actions = document.createElement('div');
      actions.className = 'rw__lb-shop-actions';

      const addB = document.createElement('button');
      addB.type = 'button';
      addB.className = 'rw__lb-shop-add';
      addB.textContent = 'Add to bag';
      addB.addEventListener('click', () => {
        stylingBag.add([{ id: v.id, quantity: 1 }]);
        this._markCardAdded(card);
        this._checkPanelComplete(panel);
      });

      const buyB = document.createElement('button');
      buyB.type = 'button';
      buyB.className = 'rw__lb-shop-buy';
      buyB.textContent = 'Buy now';
      buyB.addEventListener('click', () => {
        this._closeZoom();
        stylingBag.openCheckout([{ id: v.id, quantity: 1 }]);
      });

      actions.append(addB, buyB);
      box.append(head, swRow, sizeRow, actions);
    };

    renderBox();
    this._lbEl.appendChild(box);
  }

  _cardFromElement(el) {
    const direct = el.closest('.rw__item');
    if (direct) return direct;
    const picker = el.closest('[data-rw-picker]');
    return picker ? picker._ownerCard || null : null;
  }

  _initSearch() {
    if (!this._searchInput) return;

    this._searchInput.addEventListener('input', () => {
      this._applySearchFilter(this._searchInput.value);
    });

    if (this._searchClearBtn) {
      this._searchClearBtn.addEventListener('click', () => {
        this._searchInput.value = '';
        this._applySearchFilter('');
        this._searchInput.focus({ preventScroll: true });
      });
    }

    if (this._searchResetBtn) {
      this._searchResetBtn.addEventListener('click', () => {
        this._searchInput.value = '';
        this._applySearchFilter('');
        this._searchInput.focus({ preventScroll: true });
      });
    }
  }

  _applySearchFilter(rawQuery) {
    const q = String(rawQuery || '').trim().toLowerCase();
    if (this._searchClearBtn) {
      this._searchClearBtn.hidden = q.length === 0;
    }

    const matches = [];
    this._heroes.forEach((hero, idx) => {
      const title = (hero.dataset.name || '').toLowerCase();
      if (!q || title.includes(q)) {
        matches.push(idx);
      }
    });

    this._filtered = matches;
    const M = matches.length;
    this._isFiltered = M < this._n;

    if (this._searchCountEl) {
      this._searchCountEl.textContent = M === 1 ? '1 look' : `${M} looks`;
    }

    this._ticks.forEach((t, j) => {
      t.hidden = !matches.includes(j);
    });

    if (q.length > 0) {
      this._play(false);
    }

    if (M === 0) {
      this.classList.add('rw--empty');
      this._closeZoom();
      if (this._isMobile()) this._closeSheet(false);
      if (this._emptyEl) this._emptyEl.hidden = false;
      if (this._emptyTextEl) {
        this._emptyTextEl.textContent = `No looks match "${String(rawQuery || '').trim()}".`;
      }
      this._heroes.forEach((h) => {
        h.classList.remove('is-on', 'was');
        h.setAttribute('aria-hidden', 'true');
        const z = h.querySelector('[data-rw-zoom]');
        if (z) z.tabIndex = -1;
      });
      this._panels.forEach((p) => {
        p.hidden = true;
        p.classList.remove('is-in');
      });
      if (this._piecesEl) this._piecesEl.textContent = '0 pieces';
      this.style.setProperty('--rw-progress', '0');
      this._updateBodyA11y();
      this._renderAll();
      return;
    }

    this.classList.remove('rw--empty');
    if (this._emptyEl) this._emptyEl.hidden = true;

    let nextLook = this._index;
    if (!matches.includes(nextLook)) {
      nextLook = matches[0];
    }

    if (this._isFiltered) {
      this._filterPos = matches.indexOf(nextLook);
      this._target = this._filterPos;
      this._cur = this._filterPos;
      this._vel = 0;
    } else {
      this._filterPos = nextLook;
      this._target = nextLook;
      this._cur = nextLook;
      this._vel = 0;
    }

    for (const b of this._bodies) {
      const goal = this._isFiltered
        ? this._filteredGoal(b.a, this._target)
        : this._wrapN(b.a - this._target);
      b.goal = goal;
      b.x = goal;
      b.g = goal;
      b.vel = 0;
      b.trip = false;
    }

    this._setIndex(nextLook, false);
    this._setStill(true);
    this._renderAll();
  }

  _filteredGoal(a, curTarget) {
    if (a >= this._n) return -1;
    const fIdx = this._filtered.indexOf(a);
    if (fIdx === -1) return -1;
    const M = this._filtered.length;
    if (M <= 1) return 0;
    if (M === 2) return ((fIdx - curTarget) % 2 + 2) % 2;
    return ((fIdx - curTarget) % M + M) % M;
  }

  _rankOfBody(a) {
    if (this._isFiltered) {
      if (a >= this._n) return 99;
      const fIdx = this._filtered.indexOf(a);
      if (fIdx === -1) return 99;
      const M = this._filtered.length;
      if (M <= 1) return 0;
      if (M === 2) return fIdx - this._filterPos;
      let rel = ((fIdx - this._filterPos) % M + M) % M;
      if (rel > M / 2) rel -= M;
      return rel;
    }
    if (this._mode === 'ring') {
      const step = (2 * Math.PI) / this._N;
      const phi = this._wrapSigned((a - Math.round(this._target)) * step);
      return Math.round(phi / step);
    }
    return this._wrapN(a - Math.round(this._target));
  }

  _measure() {
    if (!this._stage) return;
    const prevMode = this._mode;
    const isMobile = this._isMobile();
    this._mode = isMobile ? 'classic' : 'ring';

    let frameH;
    if (!isMobile && this.dataset.fit === 'true' && this.dataset.heightMode === 'original') {
      let headerH = 0;
      const headers = document.querySelectorAll(
        '.shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar'
      );
      headers.forEach((h) => {
        if (h.contains(this)) return;
        const st = getComputedStyle(h);
        if (st.display === 'none' || st.visibility === 'hidden') return;
        headerH += h.getBoundingClientRect().height;
      });
      frameH = Math.max(380, window.innerHeight - headerH);
    } else {
      if (
        this._lastWinW !== window.innerWidth ||
        Math.abs(window.innerHeight - this._vh) >= 160
      ) {
        this._vh = window.innerHeight;
        this._lastWinW = window.innerWidth;
      }
      const pct = clamp(Number(this.dataset.mheightVh || 109), 50, 120);
      frameH = Math.round((this._vh * pct) / 100);
    }

    this.style.setProperty('--rw-frame-h', `${frameH}px`);

    const rect = this._stage.getBoundingClientRect();
    this._W = rect.width;
    this._H = rect.height;

    this._fs = this._mode === 'ring' ? 1.08 : 1;
    this._stage.style.setProperty('--rw-fs', String(this._fs));

    let modelH;
    let hx;
    let hy;
    if (this._mode === 'ring') {
      modelH = Math.max(200, Math.round((this._H - 34 - 18) / 1.08));
      hx = 0.5 * this._W;
      hy = 34;
      this._unit = Math.max(isMobile ? 90 : 120, 0.3 * this._W);
    } else {
      const ay = isMobile ? 22 : 36;
      const syMargin = isMobile ? 24 : 36;
      const sx = isMobile ? 0.32 : 0.125;
      modelH = Math.max(200, Math.round(this._H - syMargin - 18));
      hx = (isMobile ? 0.3 : 0.4) * this._W;
      hy = ay;
      this._unit = Math.max(isMobile ? 90 : 120, this._W * sx * 1.6);
    }

    this._stage.style.setProperty('--rw-model-h', `${modelH}px`);
    this._stage.style.setProperty('--rw-hx', `${hx}px`);
    this._stage.style.setProperty('--rw-hy', `${hy}px`);
    this.style.setProperty('--rw-ax', `${((hx / Math.max(1, this._W)) * 100).toFixed(2)}%`);

    for (const b of this._bodies) {
      b.w = b.el.offsetWidth || Math.round(modelH * 0.5625);
    }

    if (prevMode !== this._mode) {
      if (!isMobile) {
        this._dockAllPickers();
      }
      this._cur = this._target;
      this._vel = 0;
      for (const b of this._bodies) {
        const goal = this._wrapN(b.a - this._target);
        b.goal = goal;
        b.x = goal;
        b.g = goal;
        b.vel = 0;
        b.trip = false;
      }
      this._updateBodyA11y();
    }

    if (this._zoomed && this._lbEl) {
      const lbModel = this._lbEl.querySelector('.rw__lb-model');
      if (lbModel && this._lbStage) {
        const sr = this._lbStage.getBoundingClientRect();
        const h = Math.max(160, Math.min(sr.height, sr.width / 0.5625));
        lbModel.style.setProperty('--rw-model-h', `${h}px`);
        const img = lbModel.querySelector('img');
        if (img) img.sizes = `${Math.round(h * 0.5625)}px`;
      }
    }

    this._renderAll();
  }

  _setStill(val) {
    if (this._still === val) return;
    this._still = val;
    this.classList.toggle('rw--still', val);
  }

  _setIndex(i, silent = false) {
    const prev = this._index;
    this._index = ((i % this._n) + this._n) % this._n;
    if (this._isFiltered) {
      const idxInFilter = this._filtered.indexOf(this._index);
      if (idxInFilter !== -1) this._filterPos = idxInFilter;
    }
    this._updateBodyA11y();
    this._kick();

    const totalVisible = this._isFiltered ? Math.max(1, this._filtered.length) : this._n;
    const posVisible = this._isFiltered ? Math.max(0, this._filterPos) : this._index;
    this.style.setProperty('--rw-progress', ((posVisible + 1) / totalVisible).toFixed(3));

    if (silent) {
      this._heroes.forEach((h, idx) => {
        h.classList.toggle('is-on', idx === this._index);
        h.classList.remove('was');
        h.setAttribute('aria-hidden', idx === this._index ? 'false' : 'true');
        const z = h.querySelector('[data-rw-zoom]');
        if (z) z.tabIndex = idx === this._index ? 0 : -1;
      });
      return;
    }

    this._closeZoom();
    if (this._isMobile()) this._closeSheet(false);

    this._heroes.forEach((h, idx) => {
      h.classList.remove('is-on', 'was');
      if (idx === prev && prev !== this._index) h.classList.add('was');
      if (idx === this._index) h.classList.add('is-on');
      h.setAttribute('aria-hidden', idx === this._index ? 'false' : 'true');
      const z = h.querySelector('[data-rw-zoom]');
      if (z) z.tabIndex = idx === this._index ? 0 : -1;
    });

    if (this._stage && !this._reducedMotion()) {
      this._stage.classList.remove('is-sweep');
      void this._stage.offsetWidth;
      this._stage.classList.add('is-sweep');
    }

    if (this._liveEl && this._heroes[this._index]) {
      this._liveEl.textContent = this._heroes[this._index].dataset.label || '';
    }

    this._ticks.forEach((t, j) => {
      t.setAttribute('aria-current', j === this._index ? 'true' : 'false');
      const past = this._isFiltered
        ? this._filtered.indexOf(j) !== -1 && this._filtered.indexOf(j) < posVisible
        : j < this._index;
      t.classList.toggle('is-past', past);
    });

    this._panels.forEach((p, j) => {
      p.hidden = j !== this._index;
      p.classList.remove('is-in');
    });
    const activePanel = this._panels[this._index];
    if (activePanel) {
      void activePanel.offsetWidth;
      activePanel.classList.add('is-in');

      if (this._piecesEl) {
        const tpl = activePanel.querySelector('[data-rw-pieces-text]');
        const txt = tpl ? tpl.content.textContent.trim() : '3 pieces';
        this._piecesEl.textContent = txt;
        this._piecesEl.classList.remove('is-swap');
        void this._piecesEl.offsetWidth;
        this._piecesEl.classList.add('is-swap');
      }
    }

    this._clearHot();
    if (this._playing) this._restartAutoBar();
  }

  _updateBodyA11y() {
    if (!this._bodies) return;
    if (this._isFiltered) {
      const M = this._filtered.length;
      for (const b of this._bodies) {
        let accessible = false;
        if (M > 0 && b.a < this._n) {
          const fIdx = this._filtered.indexOf(b.a);
          accessible = fIdx !== -1 && fIdx !== this._filterPos;
        }
        if (accessible) {
          b.el.removeAttribute('aria-hidden');
          if (b.hit) b.hit.tabIndex = 0;
        } else {
          b.el.setAttribute('aria-hidden', 'true');
          if (b.hit) b.hit.tabIndex = -1;
        }
      }
      return;
    }

    const step = (2 * Math.PI) / this._N;
    for (const b of this._bodies) {
      let accessible = false;
      if (this._mode === 'ring') {
        const k = Math.round(this._wrapSigned((b.a - this._index) * step) / step);
        accessible = k !== 0 && Math.abs(k) <= 2;
      } else {
        const k = this._wrapN(b.a - this._index);
        accessible = k !== 0 && k <= 3;
      }

      if (accessible) {
        b.el.removeAttribute('aria-hidden');
        if (b.hit) b.hit.tabIndex = 0;
      } else {
        b.el.setAttribute('aria-hidden', 'true');
        if (b.hit) b.hit.tabIndex = -1;
      }
    }
  }

  _moveTo(T) {
    if (this._isFiltered && this._filtered.length === 0) return;

    this._target = T;
    if (this._reducedMotion()) {
      this._cur = T;
      this._vel = 0;
      for (const b of this._bodies) {
        const goal = this._isFiltered
          ? this._filteredGoal(b.a, T)
          : this._wrapN(b.a - T);
        b.goal = goal;
        b.x = goal;
        b.g = goal;
        b.vel = 0;
        b.trip = false;
      }
      if (this._isFiltered) {
        const M = this._filtered.length;
        const fPos = ((Math.round(T) % M) + M) % M;
        this._filterPos = fPos;
        this._setIndex(this._filtered[fPos], false);
      } else {
        this._setIndex(T, false);
      }
      this._setStill(true);
      this._renderAll();
      return;
    }

    this._setStill(false);
    let nextIdx;
    if (this._isFiltered) {
      const M = this._filtered.length;
      const fPos = ((Math.round(T) % M) + M) % M;
      this._filterPos = fPos;
      nextIdx = this._filtered[fPos];
    } else {
      nextIdx = ((Math.round(T) % this._n) + this._n) % this._n;
    }

    if (nextIdx !== this._index) {
      this._setIndex(nextIdx, false);
    } else if (this._playing) {
      this._restartAutoBar();
    }
    this._kick();
  }

  _next() {
    if (this._isFiltered) {
      const M = this._filtered.length;
      if (M <= 1) return;
      if (M === 2) {
        this._moveTo(this._filterPos === 0 ? 1 : 0);
        return;
      }
    }
    this._moveTo(Math.round(this._target) + 1);
  }

  _prev() {
    if (this._isFiltered) {
      const M = this._filtered.length;
      if (M <= 1) return;
      if (M === 2) {
        this._moveTo(this._filterPos === 0 ? 1 : 0);
        return;
      }
    }
    this._moveTo(Math.round(this._target) - 1);
  }

  _go(i) {
    if (this._isFiltered) {
      const M = this._filtered.length;
      if (M === 0) return;
      const targetPos = this._filtered.indexOf(i);
      if (targetPos === -1) return;
      if (M <= 2) {
        this._moveTo(targetPos);
        return;
      }
      let d = (targetPos - this._filterPos) % M;
      if (d < 0) d += M;
      if (d > M / 2) d -= M;
      this._moveTo(Math.round(this._target) + d);
      return;
    }

    let d = (i - this._index) % this._n;
    if (d < 0) d += this._n;
    if (d > 3) d -= this._n;
    this._moveTo(Math.round(this._target) + d);
  }

  _play(on) {
    this._playing = Boolean(on);
    this.classList.toggle('is-playing', this._playing);
    if (this._autoBtn) {
      this._autoBtn.setAttribute('aria-pressed', this._playing ? 'true' : 'false');
    }
    if (this._playing) {
      this._restartAutoBar();
    } else {
      window.clearTimeout(this._autoTimer);
      this._ticks.forEach((t) => t.classList.remove('is-run'));
    }
  }

  _restartAutoBar() {
    window.clearTimeout(this._autoTimer);
    this._ticks.forEach((t) => t.classList.remove('is-run'));
    if (!this._playing) return;

    const curTick = this._ticks[this._index];
    if (curTick) {
      void curTick.offsetWidth;
      curTick.classList.add('is-run');
    }

    const speed = Math.max(1000, Number(this.dataset.speed || 5000));
    this._autoTimer = window.setTimeout(() => {
      if (
        this._playing &&
        this._visible &&
        !this._dragging &&
        !document.hidden &&
        !this._panelHover &&
        !this._zoomed &&
        !this._engaged
      ) {
        this._next();
      } else if (this._playing) {
        this._restartAutoBar();
      }
    }, speed);
  }

  _engage() {
    if (this._engaged) return;
    this._engaged = true;
    this._play(false);
  }

  _kick() {
    if (this._rafId || !this._visible || document.hidden) return;
    this._lastFrame = 0;
    this._rafId = requestAnimationFrame((ts) => this._tick(ts));
  }

  _tick(ts) {
    this._rafId = 0;
    if (!this._visible || document.hidden) return;

    const dt = this._lastFrame ? Math.min(0.034, (ts - this._lastFrame) / 1000) : 1 / 60;
    this._lastFrame = ts;

    let settled = true;

    if (this._reducedMotion()) {
      this._cur = this._target;
      this._vel = 0;
      for (const b of this._bodies) {
        const goal = this._isFiltered
          ? this._filteredGoal(b.a, this._target)
          : this._wrapN(b.a - this._target);
        b.goal = goal;
        b.x = goal;
        b.g = goal;
        b.vel = 0;
        b.trip = false;
      }
    } else if (this._mode === 'ring' || this._isFiltered) {
      if (this._dragging) {
        this._cur = this._target;
        this._vel = 0;
        settled = false;
      } else {
        const sub = 3;
        const h = dt / sub;
        for (let s = 0; s < sub; s++) {
          const acc = -this._K * (this._cur - this._target) - this._C * this._vel;
          this._vel += acc * h;
          this._cur += this._vel * h;
        }
        if (Math.abs(this._cur - this._target) <= 0.0005 && Math.abs(this._vel) <= 0.0005) {
          this._cur = this._target;
          this._vel = 0;
        } else {
          settled = false;
        }
      }
    } else {
      const sub = 3;
      const h = dt / sub;
      for (const b of this._bodies) {
        const newGoal = this._wrapN(b.a - this._target);
        if (Math.abs(newGoal - b.goal) > this._N / 2) {
          b.trip = true;
          b.from = b.x;
        }
        b.goal = newGoal;

        const tau = this._dragging
          ? 0.016
          : b.trip
          ? 0.1
          : 0.03 + 0.04 * Math.min(b.goal, 4);
        b.g += (b.goal - b.g) * (1 - Math.exp(-dt / tau));

        for (let s = 0; s < sub; s++) {
          const acc = -this._K * (b.x - b.g) - this._C * b.vel;
          b.vel += acc * h;
          b.x += b.vel * h;
        }

        if (b.trip && Math.abs(b.x - b.goal) < 0.02) {
          b.trip = false;
        }

        if (
          Math.abs(b.x - b.goal) <= 0.0006 &&
          Math.abs(b.g - b.goal) <= 0.0006 &&
          Math.abs(b.vel) <= 0.0006
        ) {
          b.x = b.goal;
          b.g = b.goal;
          b.vel = 0;
          b.trip = false;
        } else {
          settled = false;
        }
      }
      if (this._dragging) settled = false;
    }

    if (settled) {
      this._setStill(true);
      this._renderAll();
    } else {
      this._setStill(false);
      this._renderAll();
      this._rafId = requestAnimationFrame((nextTs) => this._tick(nextTs));
    }
  }

  _put(b, x, bottom, scale, opacity, blur, z) {
    let op = opacity;
    if (x + (b.w * scale) / 2 < -4 || x - (b.w * scale) / 2 > this._W + 4) {
      op = 0;
    }

    const st = b.el.style;
    st.transform = `translate3d(${x.toFixed(2)}px, ${(-bottom).toFixed(2)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
    st.opacity = op.toFixed(3);
    st.zIndex = String(z);
    st.visibility = op < 0.01 ? 'hidden' : 'visible';
    st.pointerEvents = op < 0.5 ? 'none' : 'auto';

    const blurVal = blur <= 0.05 ? '' : `blur(${blur.toFixed(1)}px)`;
    if (blurVal !== b.lastBlur) {
      b.lastBlur = blurVal;
      st.filter = blurVal;
    }
  }

  _renderAll() {
    if (!this._W || !this._H || !this._bodies) return;

    const isMobile = this._isMobile();
    const blurOn = this.dataset.blur === 'true';

    if (this._isFiltered) {
      const M = this._filtered.length;
      if (M === 0) {
        for (const b of this._bodies) {
          this._put(b, 0.5 * this._W, 0, 1, 0, 0, 0);
        }
        return;
      }

      if (this._mode === 'ring') {
        const cx = 0.5 * this._W;
        const R = (isMobile ? 0.72 : 0.62) * this._W;
        const P = (isMobile ? 1.9 : 1.65) * this._W;
        const floor = this._H - 34;
        const horizon = 0.36 * this._H;
        const step = (2 * Math.PI) / this._N;

        for (const b of this._bodies) {
          if (b.a >= this._n) {
            this._put(b, cx, 0, 1, 0, 0, 0);
            continue;
          }
          const fIdx = this._filtered.indexOf(b.a);
          if (fIdx === -1) {
            this._put(b, cx, 0, 1, 0, 0, 0);
            continue;
          }
          let rel;
          if (M === 1) {
            rel = 0;
          } else if (M === 2) {
            rel = fIdx - this._cur;
          } else {
            rel = ((fIdx - this._cur) % M + M) % M;
            if (rel > M / 2) rel -= M;
          }
          const phi = rel * step;
          const z = R * (1 - Math.cos(phi));
          const persp = P / (P + z);
          const sl = Math.abs(phi) / step;
          const scale = persp * (1 + (this._fs - 1) * clamp(1 - sl, 0, 1));
          const x = cx + R * Math.sin(phi) * persp;
          const feet = horizon + (floor - horizon) * persp;
          const bottom = this._H - feet;
          const blur = blurOn ? (sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5)) : 0;
          let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
          if (this._still && sl < 0.02) opacity = 0;
          const zIdx = Math.round(scale * 1000);
          this._put(b, x, bottom, scale, opacity, blur, zIdx);
        }
      } else {
        const ax = isMobile ? 0.3 : 0.4;
        const ay = isMobile ? 22 : 36;
        const sx = isMobile ? 0.32 : 0.125;
        const sy = isMobile ? 22 : 58;
        const sr = 0.76;
        const d = isMobile ? 4 : 5;

        for (const b of this._bodies) {
          if (b.a >= this._n) {
            this._put(b, this._W * ax, ay, 1, 0, 0, 0);
            continue;
          }
          const fIdx = this._filtered.indexOf(b.a);
          if (fIdx === -1) {
            this._put(b, this._W * ax, ay, 1, 0, 0, 0);
            continue;
          }
          let k;
          if (M <= 1) {
            k = 0;
          } else if (M === 2) {
            k = ((fIdx - this._cur) % 2 + 2) % 2;
          } else {
            k = ((fIdx - this._cur) % M + M) % M;
          }
          const x = this._W * (ax + sx * k);
          const bottom = ay + sy * k;
          const scale = Math.pow(sr, k);
          let opacity = k <= d - 1 ? 1 - 0.13 * k : Math.max(0, 0.61 * (d - k));
          if (this._still && Math.abs(k) < 0.02) opacity = 0;
          const blur = blurOn ? Math.min(0.9 * k, 3.2) : 0;
          const zIdx = 1000 - Math.round(10 * k);
          this._put(b, x, bottom, scale, opacity, blur, zIdx);
        }
      }
      return;
    }

    if (this._mode === 'ring') {
      const cx = 0.5 * this._W;
      const R = (isMobile ? 0.72 : 0.62) * this._W;
      const P = (isMobile ? 1.9 : 1.65) * this._W;
      const floor = this._H - 34;
      const horizon = 0.36 * this._H;
      const step = (2 * Math.PI) / this._N;

      for (const b of this._bodies) {
        const phi = this._wrapSigned((b.a - this._cur) * step);
        const z = R * (1 - Math.cos(phi));
        const persp = P / (P + z);
        const sl = Math.abs(phi) / step;
        const scale = persp * (1 + (this._fs - 1) * clamp(1 - sl, 0, 1));
        const x = cx + R * Math.sin(phi) * persp;
        const feet = horizon + (floor - horizon) * persp;
        const bottom = this._H - feet;
        const blur = blurOn ? (sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5)) : 0;
        let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
        if (this._still && sl < 0.02) opacity = 0;
        const zIdx = Math.round(scale * 1000);
        this._put(b, x, bottom, scale, opacity, blur, zIdx);
      }
    } else {
      const ax = isMobile ? 0.3 : 0.4;
      const ay = isMobile ? 22 : 36;
      const sx = isMobile ? 0.32 : 0.125;
      const sy = isMobile ? 22 : 58;
      const sr = 0.76;
      const ex = isMobile ? 0.55 : 0.38;
      const d = isMobile ? 4 : 5;

      for (const b of this._bodies) {
        let k = b.x;
        let e = -1;

        if (b.trip && Math.abs(b.goal - b.from) > 0.001) {
          const u = clamp(Math.abs(b.x - b.from) / Math.abs(b.goal - b.from), 0, 1);
          if (b.goal > b.from) {
            if (u < 0.5) e = 2 * u * 1.4;
            else k = b.goal + 2 * (1 - u);
          } else {
            if (u < 0.5) k = b.from + 2 * u;
            else e = 2 * (1 - u) * 1.4;
          }
        } else if (k < 0) {
          e = Math.min(-k, 1.4);
        }

        if (e >= 0) {
          const x = this._W * (ax - ex * e);
          const bottom = ay - 22 * e;
          const scale = 1 + 0.14 * e;
          const opacity = Math.max(0, 1 - 1.05 * e);
          const blur = blurOn ? 4 * Math.min(e, 1) : 0;
          this._put(b, x, bottom, scale, opacity, blur, 1100);
        } else {
          const x = this._W * (ax + sx * k);
          const bottom = ay + sy * k;
          const scale = Math.pow(sr, k);
          let opacity = k <= d - 1 ? 1 - 0.13 * k : Math.max(0, 0.61 * (d - k));
          if (this._still && Math.abs(k) < 0.02) opacity = 0;
          const blur = blurOn ? Math.min(0.9 * k, 3.2) : 0;
          const zIdx = 1000 - Math.round(10 * k);
          this._put(b, x, bottom, scale, opacity, blur, zIdx);
        }
      }
    }
  }

  _clearHot() {
    this.querySelectorAll('.is-hot').forEach((el) => el.classList.remove('is-hot'));
  }

  _hot(n, scroll) {
    this._clearHot();
    if (!n) return;

    const pinScope = this._zoomed && this._lbStage ? this._lbStage : this._heroes[this._index];
    const pin = pinScope ? pinScope.querySelector(`[data-rw-pin="${n}"]`) : null;
    if (pin) pin.classList.add('is-hot');

    const panel = this._panels[this._index];
    const card = panel ? panel.querySelector(`.rw__item[data-rw-card="${n}"]`) : null;
    if (card) {
      card.classList.add('is-hot');
      if (scroll) this._revealCard(card);
    }
  }

  _revealCard(card) {
    const panel = card.closest('[data-rw-panel]');
    const list = panel ? panel.querySelector('.rw__items') : null;
    const behavior = this._reducedMotion() ? 'auto' : 'smooth';

    if (list && list.scrollWidth > list.clientWidth + 2) {
      const cardRect = card.getBoundingClientRect();
      const listRect = list.getBoundingClientRect();
      list.scrollBy({ left: cardRect.left - listRect.left - 20, behavior });
      return;
    }

    if (list && list.scrollHeight > list.clientHeight + 2) {
      list.scrollTo({ top: Math.max(0, card.offsetTop - list.offsetTop - 12), behavior });
      return;
    }

    const r = card.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight - 140) {
      window.scrollBy({ top: r.top - 0.3 * window.innerHeight, behavior });
    }
  }

  _openZoom() {
    if (this._zoomed || !this._lbEl || !this._lbStage) return;
    const hero = this._heroes[this._index];
    if (!hero) return;

    this._engage();
    this._clearHot();
    window.clearTimeout(this._lbEmptyTimer);

    const oldShop = this._lbEl.querySelector('.rw__lb-shop');
    if (oldShop) oldShop.remove();

    const shadow = hero.querySelector('.rw__shadow');
    const fig = hero.querySelector('.rw__figure');
    if (!fig) return;

    this._lbStage.innerHTML = '';
    const model = document.createElement('div');
    model.className = 'rw__lb-model';
    if (shadow) model.appendChild(shadow.cloneNode(true));

    const clonedFig = fig.cloneNode(true);
    clonedFig.classList.add('is-img-ready');
    const zoomBtn = clonedFig.querySelector('[data-rw-zoom]');
    if (zoomBtn) zoomBtn.remove();

    clonedFig.querySelectorAll('.rw__pin').forEach((p) => {
      p.tabIndex = 0;
    });

    const img = clonedFig.querySelector('img');
    if (img) {
      img.loading = 'eager';
      img.classList.add('is-decoded');
    }

    const heroArt = hero.querySelector('.rw__art');
    const clonedArt = clonedFig.querySelector('.rw__art');
    const footVal = hero.style.getPropertyValue('--rw-foot') || (heroArt && heroArt.style.getPropertyValue('--rw-foot'));
    if (clonedArt && footVal) {
      clonedArt.style.setProperty('--rw-foot', footVal);
    }

    model.appendChild(clonedFig);
    this._lbStage.appendChild(model);

    const sr = this._lbStage.getBoundingClientRect();
    const h = Math.max(160, Math.min(sr.height, sr.width / 0.5625));
    model.style.setProperty('--rw-model-h', `${h}px`);
    if (img) img.sizes = `${Math.round(h * 0.5625)}px`;

    const word = this._lbEl.dataset.word || 'Look';
    if (this._lbKicker) this._lbKicker.textContent = `${word} ${String(this._index + 1).padStart(2, '0')}`;
    if (this._lbName) this._lbName.textContent = hero.dataset.name || '';

    this._zoomed = true;
    this.classList.add('rw--zoom');
    this._lbEl.setAttribute('aria-hidden', 'false');

    if (!this._reducedMotion()) {
      const a = fig.getBoundingClientRect();
      const b = clonedFig.getBoundingClientRect();
      if (a.height > 0 && b.height > 0) {
        model.style.transition = 'none';
        model.style.transformOrigin = '0 100%';
        model.style.transform = `translate3d(${(a.left - b.left).toFixed(2)}px, ${(a.bottom - b.bottom).toFixed(2)}px, 0) scale(${(a.height / b.height).toFixed(4)})`;
        void model.offsetWidth;
        model.style.transition = '';
        model.style.transform = '';
      }
    }

    const closeBtn = this._lbEl.querySelector('[data-rw-zoom-close]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  _closeZoom() {
    if (!this._zoomed || !this._lbEl) return;
    this._zoomed = false;

    const oldShop = this._lbEl.querySelector('.rw__lb-shop');
    if (oldShop) oldShop.remove();

    const model = this._lbStage ? this._lbStage.querySelector('.rw__lb-model') : null;
    const hero = this._heroes[this._index];
    const heroFig = hero ? hero.querySelector('.rw__figure') : null;
    const lbFig = model ? model.querySelector('.rw__figure') : null;

    if (!this._reducedMotion() && model && heroFig && lbFig) {
      const a = heroFig.getBoundingClientRect();
      const b = lbFig.getBoundingClientRect();
      if (a.height > 0 && b.height > 0) {
        model.style.transformOrigin = '0 100%';
        model.style.transform = `translate3d(${(a.left - b.left).toFixed(2)}px, ${(a.bottom - b.bottom).toFixed(2)}px, 0) scale(${(a.height / b.height).toFixed(4)})`;
      }
    }

    const focusWasInside = this._lbEl.contains(document.activeElement);
    this.classList.remove('rw--zoom');
    this._lbEl.setAttribute('aria-hidden', 'true');

    if (focusWasInside && this._stage) {
      this._stage.focus({ preventScroll: true });
    }

    window.clearTimeout(this._lbEmptyTimer);
    this._lbEmptyTimer = window.setTimeout(
      () => {
        if (!this._zoomed && this._lbStage) {
          this._lbStage.innerHTML = '';
        }
      },
      this._reducedMotion() ? 0 : 950
    );
  }

  _ensureSheetHost() {
    if (this._sheetHost) return this._sheetHost;
    const host = document.createElement('div');
    host.className = 'rw-sheet-host';

    const scrim = document.createElement('button');
    scrim.type = 'button';
    scrim.className = 'rw__pick-scrim';
    scrim.setAttribute('data-rw-pick-close', '');
    scrim.tabIndex = -1;
    scrim.setAttribute('aria-hidden', 'true');
    host.appendChild(scrim);

    host.addEventListener('click', (e) => this._handleClick(e));
    host.addEventListener('change', (e) => {
      const t = e.target;
      if (!(t instanceof HTMLInputElement)) return;
      this._engage();
      const card = this._cardFromElement(t);
      if (card) this._syncCardOptions(card, true);
    });
    host.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        this._closeSheet(true);
      }
    });

    document.body.appendChild(host);
    this._sheetHost = host;
    return host;
  }

  _copySheetVars(host) {
    const cs = getComputedStyle(this);
    const vars = [
      '--rw-panel',
      '--rw-text',
      '--rw-muted',
      '--rw-line',
      '--rw-accent',
      '--rw-on-accent',
      '--rw-btn-bg',
      '--rw-btn-fg',
      '--rw-btn-radius',
      '--rw-pill-radius',
      '--rw-bar-r',
      '--rw-thumb-radius',
      '--rw-pt-size',
      '--rw-price',
      '--rw-opt',
      '--rw-ease',
      '--rw-ease-sheet',
      '--rw-ease-spring'
    ];
    for (const v of vars) {
      host.style.setProperty(v, cs.getPropertyValue(v));
    }
    host.style.fontFamily = cs.fontFamily;
    host.style.color = cs.color;
  }

  _togglePicker(card, addBtn) {
    if (card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
    const picker = card._pickerEl || card.querySelector('[data-rw-picker]');
    if (!picker) return;

    const isOpen = card.classList.contains('is-picking');
    if (isOpen) {
      this._closePicker(card, false);
    } else {
      this._openPicker(card, addBtn, true);
    }
  }

  _openPicker(card, addBtn, focusRadio) {
    const picker = card._pickerEl || card.querySelector('[data-rw-picker]');
    if (!picker || card.classList.contains('is-added')) return;

    picker._ownerCard = card;
    card._pickerEl = picker;

    if (this._isMobile()) {
      if (this._activeSheetCard && this._activeSheetCard !== card) {
        this._closeSheet(false);
      }
      const host = this._ensureSheetHost();
      this._copySheetVars(host);
      picker.hidden = false;
      host.appendChild(picker);
      void host.offsetWidth;
      host.classList.add('is-open');
      this.classList.add('rw--picking');
      this._activeSheetCard = card;
      this._lastPlusBtn = addBtn || card.querySelector('[data-rw-add]');
    } else {
      picker.hidden = false;
      this._revealCard(card);
    }

    card.classList.add('is-picking');
    const btn = addBtn || card.querySelector('[data-rw-add]');
    if (btn) btn.setAttribute('aria-expanded', 'true');

    if (focusRadio) {
      const checked = picker.querySelector('input[type="radio"]:checked') || picker.querySelector('input[type="radio"]');
      if (checked) checked.focus({ preventScroll: true });
    }
  }

  _closePicker(card, returnFocus) {
    const picker = card._pickerEl || card.querySelector('[data-rw-picker]');
    if (!picker) return;

    if (picker.parentNode !== card) {
      card.appendChild(picker);
    }
    picker.hidden = true;
    card.classList.remove('is-picking');

    const btn = card.querySelector('[data-rw-add]');
    if (btn && !card.classList.contains('is-added')) {
      btn.setAttribute('aria-expanded', 'false');
    }

    if (this._activeSheetCard === card) {
      this._activeSheetCard = null;
      this.classList.remove('rw--picking');
      if (this._sheetHost) this._sheetHost.classList.remove('is-open');
      if (returnFocus && this._lastPlusBtn) {
        this._lastPlusBtn.focus({ preventScroll: true });
      }
      this._lastPlusBtn = null;
    }
  }

  _closeSheet(returnFocus) {
    if (!this._activeSheetCard) return;
    this._closePicker(this._activeSheetCard, returnFocus);
  }

  _dockAllPickers() {
    if (this._activeSheetCard) {
      this._closePicker(this._activeSheetCard, false);
    }
    if (this._sheetHost) {
      this._sheetHost.classList.remove('is-open');
    }
    this.classList.remove('rw--picking');
  }

  _confirmCard(card) {
    if (card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
    this._syncCardOptions(card, true);

    const variantId = Number(card.dataset.selected);
    const panel = card.closest('[data-rw-panel]');
    const msgEl = panel ? panel.querySelector('[data-rw-msg]') : null;
    if (msgEl) msgEl.textContent = '';

    card.classList.add('is-loading');
    try {
      stylingBag.add([{ id: variantId, quantity: 1 }]);
      card.classList.remove('is-loading');
      this._markCardAdded(card);
      this._checkPanelComplete(panel);
    } catch (err) {
      card.classList.remove('is-loading');
      if (msgEl) {
        msgEl.textContent = (err && err.message) || this.dataset.msgError || 'Couldn’t add to bag. Please try again.';
      }
    }
  }

  _markCardAdded(card) {
    this._closePicker(card, false);
    card.classList.add('is-added');
    const btn = card.querySelector('[data-rw-add]');
    if (btn) {
      btn.removeAttribute('aria-expanded');
      if (btn.dataset.addedLabel) {
        btn.setAttribute('aria-label', btn.dataset.addedLabel);
      }
    }
    if (this._isMobile() && !this._reducedMotion() && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(12);
      } catch {
        // Ignore
      }
    }
  }

  _addFullLook(panel, ctaBtn) {
    if (panel.classList.contains('is-complete')) {
      stylingBag.openCheckout(null);
      return;
    }
    if (ctaBtn.classList.contains('is-loading')) return;

    const msgEl = panel.querySelector('[data-rw-msg]');
    if (msgEl) msgEl.textContent = '';

    const cards = Array.from(panel.querySelectorAll('.rw__item')).filter((c) => {
      if (c.classList.contains('is-added')) return false;
      const variants = this._cardVariants.get(c) || [];
      return variants.some((v) => v.a);
    });

    const ready = [];
    const pending = [];

    for (const card of cards) {
      const directId = card.dataset.variantId;
      if (directId) {
        ready.push({ card, id: Number(directId) });
      } else if (card.dataset.touched === '1' && card.dataset.selected) {
        ready.push({ card, id: Number(card.dataset.selected) });
      } else {
        pending.push(card);
      }
    }

    if (ready.length > 0) {
      ctaBtn.classList.add('is-loading');
      ready.forEach((r) => r.card.classList.add('is-loading'));
      try {
        stylingBag.add(ready.map((r) => ({ id: r.id, quantity: 1 })));
        ready.forEach((r) => {
          r.card.classList.remove('is-loading');
          this._markCardAdded(r.card);
        });
      } catch (err) {
        ready.forEach((r) => r.card.classList.remove('is-loading'));
        if (msgEl) {
          msgEl.textContent = (err && err.message) || this.dataset.msgError || 'Couldn’t add to bag. Please try again.';
        }
      } finally {
        ctaBtn.classList.remove('is-loading');
      }
    }

    if (pending.length > 0) {
      if (this._isMobile()) {
        this._openPicker(pending[0], pending[0].querySelector('[data-rw-add]'), true);
      } else {
        pending.forEach((c, idx) => {
          this._openPicker(c, c.querySelector('[data-rw-add]'), idx === 0);
        });
      }
      this._revealCard(pending[0]);
      if (msgEl) {
        const names = pending.map((c) => c.dataset.title || '').filter(Boolean).join(', ');
        const tpl = this.dataset.msgChoose || 'Pick a size for: [items]';
        msgEl.textContent = tpl.replace('[items]', names);
      }
    }

    this._checkPanelComplete(panel);
  }

  _checkPanelComplete(panel) {
    if (!panel) return;
    const allCards = Array.from(panel.querySelectorAll('.rw__item'));
    if (allCards.length >= 2 && allCards.every((c) => c.classList.contains('is-added'))) {
      panel.classList.add('is-complete');
      const msgEl = panel.querySelector('[data-rw-msg]');
      if (msgEl) msgEl.textContent = '';
    }
  }
}

if (!customElements.get('runway-section')) {
  customElements.define('runway-section', RunwaySection);
}
