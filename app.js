/* ═══════════════════════════════════════════════
   KL's Moto Customs — app.js
   ═══════════════════════════════════════════════ */

/* ── STATE ──────────────────────────────────── */
let currentUser = null;
let cart = [];
let activeCategory = 'All';
let selectedEmoji = '🔧';

/* ── USERS ──────────────────────────────────── */
const USERS = [
  { username: 'admin',    password: 'admin',   name: 'Admin',       isAdmin: true  },
  { username: 'rider_kl', password: '1234',    name: 'KL Rider',    isAdmin: false },
];

/* ── PRODUCTS ────────────────────────────────── */
/* Using Unsplash for real motorcycle part photos */
let products = [
  {
    id: 1,
    name: 'Akrapovic Slip-On Exhaust',
    brand: 'Akrapovic',
    price: 18500,
    origPrice: 22000,
    category: 'Exhaust',
    description: 'Carbon fiber slip-on muffler for sportbikes. Titanium construction, reduces weight by 1.2kg, deep throaty note. Fits most 600cc+ inline-4 platforms.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    emoji: '🔧',
    isNew: false,
    onSale: true,
    stock: 3,
    seller: 'KL Moto'
  },
  {
    id: 2,
    name: 'Öhlins STX36 Rear Shock',
    brand: 'Öhlins',
    price: 32000,
    origPrice: null,
    category: 'Suspension',
    description: 'STX36 twin-tube technology for unmatched control. Fully adjustable preload, compression and rebound. Universal fitment bracket included.',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&q=80',
    emoji: '⚙️',
    isNew: true,
    onSale: false,
    stock: 2,
    seller: 'KL Moto'
  },
  {
    id: 3,
    name: 'Brembo M50 Monobloc Calipers',
    brand: 'Brembo',
    price: 28500,
    origPrice: 31000,
    category: 'Brakes',
    description: 'CNC-machined from a single aluminum block. Radial mount, 4-piston design. Delivers surgical brake feel and superior heat dissipation.',
    image: 'https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?w=600&q=80',
    emoji: '🔩',
    isNew: false,
    onSale: true,
    stock: 5,
    seller: 'KL Moto'
  },
  {
    id: 4,
    name: 'Rizoma LED Headlight Kit',
    brand: 'Rizoma',
    price: 9800,
    origPrice: null,
    category: 'Lighting',
    description: 'Full LED conversion kit with DRL strip. IP67 waterproof, plug-and-play harness. 6000K daylight white output with amber turn signals.',
    image: 'https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=600&q=80',
    emoji: '💡',
    isNew: true,
    onSale: false,
    stock: 8,
    seller: 'KL Moto'
  },
  {
    id: 5,
    name: 'Carbon Fiber Fairing Set',
    brand: 'Puig',
    price: 42000,
    origPrice: 50000,
    category: 'Body & Fairings',
    description: '2×2 twill weave carbon fiber. Includes nose, mid, and tail fairings. Pre-drilled for OEM fitment. UV-resistant clear coat finish.',
    image: 'https://images.unsplash.com/photo-1558980394-34764db076b4?w=600&q=80',
    emoji: '🎨',
    isNew: false,
    onSale: true,
    stock: 1,
    seller: 'KL Moto'
  },
  {
    id: 6,
    name: 'Michelin Power RS Tire Set',
    brand: 'Michelin',
    price: 14500,
    origPrice: null,
    category: 'Wheels & Tires',
    description: 'Front 120/70 ZR17 + Rear 180/55 ZR17. ACT+ compound for wet and dry performance. Ideal for street and occasional track use.',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600&q=80',
    emoji: '🛞',
    isNew: false,
    onSale: false,
    stock: 6,
    seller: 'KL Moto'
  },
  {
    id: 7,
    name: 'Alpinestars Supertech R Boots',
    brand: 'Alpinestars',
    price: 21000,
    origPrice: 24500,
    category: 'Riding Gear',
    description: 'CE Level 2 certified racing boot. Microfiber upper with aluminum heel and toe reinforcements. Torsion control plate built-in.',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80',
    emoji: '🦺',
    isNew: false,
    onSale: true,
    stock: 4,
    seller: 'KL Moto'
  },
  {
    id: 8,
    name: 'Healtech GIpro ATRE Shift Light',
    brand: 'Healtech',
    price: 4200,
    origPrice: null,
    category: 'Electronics',
    description: 'Gear indicator with auto-tune. Includes RPM shift light and eliminates throttle restriction error (TRE). Universal fitment with brand-specific harness.',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80',
    emoji: '🔦',
    isNew: true,
    onSale: false,
    stock: 10,
    seller: 'KL Moto'
  },
  {
    id: 9,
    name: 'SW-Motech Evo Tank Bag',
    brand: 'SW-Motech',
    price: 5800,
    origPrice: 6500,
    category: 'Accessories',
    description: '5–9L expandable tank bag with magnetic mount. Includes rain cover, shoulder strap, and tablet pocket. Works on bare steel and most fuel tank surfaces.',
    image: 'https://images.unsplash.com/photo-1558981285-6f0c68b0e0fa?w=600&q=80',
    emoji: '🪝',
    isNew: false,
    onSale: true,
    stock: 7,
    seller: 'KL Moto'
  },
  {
    id: 10,
    name: 'Dynojet Power Commander 6',
    brand: 'Dynojet',
    price: 16500,
    origPrice: null,
    category: 'Engine',
    description: 'Fuel and ignition tuning module. AutoTune compatible. USB connectivity for PC tuning. 256 RPM x 256 throttle position tuning table.',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80',
    emoji: '⛽',
    isNew: true,
    onSale: false,
    stock: 3,
    seller: 'KL Moto'
  },
  {
    id: 11,
    name: 'HJC RPHA 11 Pro Helmet',
    brand: 'HJC',
    price: 17800,
    origPrice: 20000,
    category: 'Riding Gear',
    description: 'Premium P.I.M. Plus shell (carbon composite). Double D-ring, emergency release cheek pads, Pinlock-ready visor. Sizes XS–XXL.',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&q=80',
    emoji: '🏍',
    isNew: false,
    onSale: true,
    stock: 5,
    seller: 'KL Moto'
  },
  {
    id: 12,
    name: 'Renthal Fatbar 36 Handlebars',
    brand: 'Renthal',
    price: 3900,
    origPrice: null,
    category: 'Accessories',
    description: '36mm Fatbar for enduro and adventure bikes. 7075 aluminum alloy, 28.6mm clamp area, 800mm width. Multiple bend options available.',
    image: 'https://images.unsplash.com/photo-1526397751294-331021109fbd?w=600&q=80',
    emoji: '🏁',
    isNew: false,
    onSale: false,
    stock: 12,
    seller: 'KL Moto'
  },
];

let nextId = products.length + 1;

/* ── CATEGORIES ──────────────────────────────── */
function getCategories() {
  const cats = ['All', ...new Set(products.map(p => p.category))];
  return cats;
}

/* ── PAGE NAVIGATION ─────────────────────────── */
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (page === 'shop') renderShop();
  if (page === 'home') renderHome();
  if (page === 'sell') renderSellPage();
}

/* ── RENDER HOME ─────────────────────────────── */
function renderHome() {
  const featured = products.filter(p => p.onSale || p.isNew).slice(0, 4);
  renderProducts(featured, 'home-featured');
  document.getElementById('stat-products').textContent = products.length;
}

/* ── RENDER SHOP ─────────────────────────────── */
function renderShop() {
  renderCategoryFilters();
  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);
  renderProducts(filtered, 'shop-grid');
  document.getElementById('product-count').textContent =
    filtered.length + ' PRODUCTS';
}

function renderCategoryFilters() {
  const container = document.getElementById('category-filters');
  container.innerHTML = getCategories().map(cat => `
    <div class="cat-pill ${cat === activeCategory ? 'active' : ''}"
         onclick="filterCategory('${cat}')">${cat}</div>
  `).join('');
}

function filterCategory(cat) {
  activeCategory = cat;
  renderShop();
}

/* ── RENDER PRODUCTS ─────────────────────────── */
function renderProducts(list, containerId) {
  const container = document.getElementById(containerId);
  if (!list.length) {
    container.innerHTML = `<div style="color:var(--text3);grid-column:1/-1;padding:3rem;text-align:center">
      No products found.</div>`;
    return;
  }
  container.innerHTML = list.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.05}s" onclick="openPreview(${p.id})">
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}"
          style="width:100%;height:100%;object-fit:cover;border-radius:2px;"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div style="display:none;align-items:center;justify-content:center;
          width:100%;height:100%;font-size:4rem;">${p.emoji}</div>
        ${p.isNew ? '<div class="product-badge badge-new">NEW</div>' : ''}
        ${p.onSale ? '<div class="product-badge badge-sale">SALE</div>' : ''}
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-brand">${p.brand || ''}</div>
        <div class="product-price-row">
          <div class="product-price">₱${p.price.toLocaleString()}</div>
          ${p.origPrice ? `<div class="product-orig">₱${p.origPrice.toLocaleString()}</div>` : ''}
        </div>
        <button class="btn-add-cart" onclick="event.stopPropagation();addToCart(${p.id})">
          + Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

/* ── PRODUCT PREVIEW ─────────────────────────── */
function openPreview(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const discount = p.origPrice
    ? Math.round((1 - p.price / p.origPrice) * 100) + '% OFF'
    : '';
  document.getElementById('preview-body').innerHTML = `
    <div class="preview-img">
      <div class="preview-img-bg"></div>
      <img src="${p.image}" alt="${p.name}"
        style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;border-radius:2px;"
        onerror="this.style.display='none'">
      <span style="position:relative;z-index:1;font-size:5rem;">${p.emoji}</span>
    </div>
    <div class="preview-info">
      <div class="preview-category">${p.category} ${discount ? '· <span style="color:var(--accent2)">'+discount+'</span>' : ''}</div>
      <div class="preview-name">${p.name}</div>
      <div class="preview-brand">${p.brand || ''}</div>
      <div class="preview-price">₱${p.price.toLocaleString()}</div>
      ${p.origPrice ? `<div style="color:var(--text3);font-size:0.85rem;text-decoration:line-through;">₱${p.origPrice.toLocaleString()}</div>` : ''}
      <div class="preview-desc">${p.description}</div>
      <div class="preview-stock">● ${p.stock} in stock</div>
      <div class="preview-seller">Sold by: ${p.seller || 'KL Moto'}</div>
      <button class="btn-primary" style="margin-top:auto"
        onclick="addToCart(${p.id});closeModal('preview-modal')">
        Add to Cart
      </button>
      ${currentUser && currentUser.isAdmin ? `
        <button class="btn-secondary" style="margin-top:0.5rem"
          onclick="deleteProduct(${p.id});closeModal('preview-modal')">
          🗑 Delete Product
        </button>` : ''}
    </div>
  `;
  openModal('preview-modal');
}

/* ── DELETE PRODUCT (admin only) ─────────────── */
function deleteProduct(id) {
  if (!currentUser || !currentUser.isAdmin) return;
  products = products.filter(p => p.id !== id);
  toast('Product removed.');
  renderShop();
  renderHome();
}

/* ── CART ────────────────────────────────────── */
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    if (existing.qty >= p.stock) { toast('Max stock reached!'); return; }
    existing.qty++;
  } else {
    cart.push({ ...p, qty: 1 });
  }
  updateCartBadge();
  renderCart();
  toast('Added to cart: ' + p.name);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartBadge();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cart-badge');
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function renderCart() {
  const container = document.getElementById('cart-items');
  if (!cart.length) {
    container.innerHTML = `
      <div style="padding:3rem;text-align:center;color:var(--text3)">
        <div style="font-size:3rem;margin-bottom:1rem">🏍</div>
        <div style="font-family:'Barlow Condensed',sans-serif;letter-spacing:2px">CART IS EMPTY</div>
      </div>`;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item.name}"
            style="width:100%;height:100%;object-fit:cover;"
            onerror="this.style.display='none';this.parentElement.textContent='${item.emoji}'">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₱${(item.price * item.qty).toLocaleString()}</div>
          <div class="qty-control">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <div class="qty-display">${item.qty}</div>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
      </div>
    `).join('');
  }
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cart-total').textContent = '₱' + total.toLocaleString();
}

function toggleCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  const isOpen = sidebar.classList.contains('open');
  sidebar.classList.toggle('open', !isOpen);
  overlay.classList.toggle('open', !isOpen);
  if (!isOpen) renderCart();
}

/* ── CHECKOUT ────────────────────────────────── */
function openCheckout() {
  if (!cart.length) { toast('Your cart is empty!'); return; }
  toggleCart();

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = 250;
  const grandTotal = total + shipping;

  document.getElementById('checkout-content').innerHTML = `
    <div class="modal-title">CHECKOUT <span>SUMMARY</span></div>
    <div class="checkout-grid">
      <div class="checkout-summary">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:1.3rem;letter-spacing:2px;margin-bottom:1rem">
          ORDER ITEMS
        </div>
        <div class="checkout-items">
          ${cart.map(i => `
            <div class="checkout-item">
              <span class="checkout-item-name">${i.name} ×${i.qty}</span>
              <span class="checkout-item-price">₱${(i.price * i.qty).toLocaleString()}</span>
            </div>`).join('')}
        </div>
        <div class="checkout-divider"></div>
        <div class="checkout-item">
          <span class="checkout-item-name">Shipping</span>
          <span class="checkout-item-price">₱${shipping.toLocaleString()}</span>
        </div>
        <div class="checkout-divider"></div>
        <div class="checkout-total">
          <span>TOTAL</span>
          <span>₱${grandTotal.toLocaleString()}</span>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:1.2rem;">
        <div style="font-family:'Bebas Neue',sans-serif;font-size:1.3rem;letter-spacing:2px;">
          DELIVERY DETAILS
        </div>
        <div class="form-group">
          <label class="form-label">Full Name</label>
          <input class="form-input" id="co-name" placeholder="Juan dela Cruz"
            value="${currentUser ? currentUser.name : ''}">
        </div>
        <div class="form-group">
          <label class="form-label">Address</label>
          <input class="form-input" id="co-addr" placeholder="Street, City, Province">
        </div>
        <div class="form-group">
          <label class="form-label">Phone</label>
          <input class="form-input" id="co-phone" placeholder="09XXXXXXXXX">
        </div>
        <div class="form-group">
          <label class="form-label">Payment Method</label>
          <select class="form-select" id="co-pay">
            <option value="cod">Cash on Delivery</option>
            <option value="gcash">GCash</option>
            <option value="bank">Bank Transfer</option>
          </select>
        </div>
        <button class="btn-primary" style="margin-top:auto" onclick="placeOrder()">
          Place Order — ₱${grandTotal.toLocaleString()}
        </button>
      </div>
    </div>
  `;
  openModal('checkout-modal');
}

function placeOrder() {
  const name = document.getElementById('co-name').value.trim();
  const addr = document.getElementById('co-addr').value.trim();
  const phone = document.getElementById('co-phone').value.trim();
  if (!name || !addr || !phone) { toast('Please fill in all delivery details.'); return; }

  const orderNum = 'KL-' + Date.now().toString().slice(-6);

  document.getElementById('checkout-content').innerHTML = `
    <div class="success-screen">
      <div class="success-icon">🏁</div>
      <div class="success-title">ORDER PLACED!</div>
      <div class="success-sub">Thank you, ${name}. Your parts are on the way.</div>
      <div class="order-number">Order #${orderNum}</div>
      <div style="margin-top:1.5rem;font-size:0.85rem;color:var(--text3)">
        Delivering to: ${addr}<br>We'll contact you at ${phone}.
      </div>
      <button class="btn-primary" style="margin-top:2rem"
        onclick="closeModal('checkout-modal');showPage('shop')">
        Continue Shopping
      </button>
    </div>
  `;

  cart = [];
  updateCartBadge();
}

/* ── AUTH ────────────────────────────────────── */
function login() {
  const username = document.getElementById('login-user').value.trim();
  const password = document.getElementById('login-pass').value;
  if (!username) { toast('Enter a username.'); return; }

  const found = USERS.find(u =>
    u.username.toLowerCase() === username.toLowerCase() && u.password === password
  );

  if (found) {
    setUser(found);
  } else {
    // Allow any username/password as a demo user
    const demoUser = { username, password, name: username, isAdmin: false };
    setUser(demoUser);
  }
  closeModal('login-modal');
}

function register() {
  const name = document.getElementById('reg-name').value.trim();
  const username = document.getElementById('reg-user').value.trim();
  const password = document.getElementById('reg-pass').value;
  if (!name || !username || !password) { toast('Please fill in all fields.'); return; }

  const exists = USERS.find(u => u.username.toLowerCase() === username.toLowerCase());
  if (exists) { toast('Username already taken. Try another.'); return; }

  const newUser = { username, password, name, isAdmin: false };
  USERS.push(newUser);
  setUser(newUser);
  closeModal('login-modal');
  toast('Account created! Welcome, ' + name + '!');
}

function setUser(user) {
  currentUser = user;
  document.getElementById('auth-logged-out').style.display = 'none';
  document.getElementById('auth-logged-in').style.display = 'flex';
  document.getElementById('user-avatar').textContent = user.name[0].toUpperCase();
  document.getElementById('user-avatar').title = user.name + (user.isAdmin ? ' (Admin)' : '');

  if (user.isAdmin) {
    document.getElementById('user-avatar').style.background = '#ffb347';
    document.getElementById('user-avatar').style.color = '#0a0a0a';
  }

  renderSellPage();
  toast('Welcome back, ' + user.name + (user.isAdmin ? ' 👑' : '') + '!');
}

function logout() {
  currentUser = null;
  document.getElementById('auth-logged-out').style.display = 'block';
  document.getElementById('auth-logged-in').style.display = 'none';
  renderSellPage();
  toast('Logged out. Ride safe! 🏍');
}

/* ── SELL PAGE ───────────────────────────────── */
function renderSellPage() {
  const gate = document.getElementById('sell-gate');
  const form = document.getElementById('sell-form-container');
  if (currentUser) {
    gate.style.display = 'none';
    form.style.display = 'block';
  } else {
    gate.style.display = 'block';
    form.style.display = 'none';
  }
}

function addProduct() {
  const name = document.getElementById('p-name').value.trim();
  const price = parseFloat(document.getElementById('p-price').value);
  const category = document.getElementById('p-category').value;

  if (!name) { toast('Product name is required.'); return; }
  if (!price || price <= 0) { toast('Enter a valid price.'); return; }
  if (!category) { toast('Select a category.'); return; }

  const brand = document.getElementById('p-brand').value.trim();
  const origPrice = parseFloat(document.getElementById('p-orig-price').value) || null;
  const stock = parseInt(document.getElementById('p-stock').value) || 1;
  const desc = document.getElementById('p-desc').value.trim();
  const isNew = document.getElementById('p-new').checked;
  const onSale = document.getElementById('p-sale').checked;

  // Use a category-relevant Unsplash photo
  const categoryImages = {
    'Exhaust':         'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    'Suspension':      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&q=80',
    'Brakes':          'https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?w=600&q=80',
    'Lighting':        'https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=600&q=80',
    'Body & Fairings': 'https://images.unsplash.com/photo-1558980394-34764db076b4?w=600&q=80',
    'Wheels & Tires':  'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600&q=80',
    'Riding Gear':     'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80',
    'Electronics':     'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80',
    'Accessories':     'https://images.unsplash.com/photo-1558981285-6f0c68b0e0fa?w=600&q=80',
    'Engine':          'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80',
  };

  const newProduct = {
    id: nextId++,
    name,
    brand,
    price,
    origPrice,
    category,
    description: desc || 'No description provided.',
    image: categoryImages[category] || 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    emoji: selectedEmoji,
    isNew,
    onSale,
    stock,
    seller: currentUser ? currentUser.name : 'Seller',
  };

  products.unshift(newProduct);

  // Reset form
  document.getElementById('p-name').value = '';
  document.getElementById('p-brand').value = '';
  document.getElementById('p-price').value = '';
  document.getElementById('p-orig-price').value = '';
  document.getElementById('p-stock').value = '1';
  document.getElementById('p-desc').value = '';
  document.getElementById('p-new').checked = false;
  document.getElementById('p-sale').checked = false;
  document.getElementById('p-category').value = '';
  setEmoji('🔧');

  renderHome();
  toast('✅ Product listed: ' + name);
  showPage('shop');
}

/* ── EMOJI PICKER ────────────────────────────── */
function setEmoji(emoji) {
  selectedEmoji = emoji;
  document.querySelectorAll('.emoji-opt').forEach(el => {
    el.classList.toggle('selected', el.dataset.emoji === emoji);
  });
}

/* ── MODALS ──────────────────────────────────── */
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

/* ── TAB SWITCH (LOGIN) ──────────────────────── */
function switchTab(tab) {
  document.getElementById('signin-form').style.display = tab === 'signin' ? 'flex' : 'none';
  document.getElementById('signup-form').style.display = tab === 'signup' ? 'flex' : 'none';
  document.getElementById('tab-signin').classList.toggle('active', tab === 'signin');
  document.getElementById('tab-signup').classList.toggle('active', tab === 'signup');
}

/* ── TOAST ───────────────────────────────────── */
let toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

/* ── CLOSE MODALS ON OVERLAY CLICK ──────────── */
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) closeModal(this.id);
  });
});

/* ── EMOJI PICKER CLICK ──────────────────────── */
document.getElementById('emoji-picker').addEventListener('click', function(e) {
  const opt = e.target.closest('.emoji-opt');
  if (opt) setEmoji(opt.dataset.emoji);
});

/* ── INIT ────────────────────────────────────── */
renderHome();
renderCart();
updateCartBadge();
