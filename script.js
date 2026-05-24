/* ==========================================
   O2 PREMIUM RESTAURANT — SCRIPT.JS
   ========================================== */

'use strict';

/* ==========================================
   MENU DATA
   ========================================== */
const MENU_ITEMS = [
  // BURGERS
  { id: 1, name: "Volcano Burger", price: 18, category: "burgers", description: "Double smash patty, ghost pepper sauce, caramelized onion, truffle aioli on brioche bun.", image: "images/burgers/volcano_burger.jpg", rating: 4.9, calories: 850, prep: "15 min", popular: true, spicy: true, orders: 347 },
  { id: 2, name: "Classic Smash", price: 14, category: "burgers", description: "Crispy smash patty, American cheese, pickle, special O2 sauce, soft potato bun.", image: "images/burgers/classic_smash.jpg", rating: 4.7, calories: 680, prep: "12 min", popular: false, spicy: false, orders: 218 },
  { id: 3, name: "Truffle Beast", price: 26, category: "burgers", description: "Wagyu beef patty, black truffle shavings, aged gruyère, foie gras mousse, gold flake.", image: "images/burgers/truffle_beast.jpg", rating: 5.0, calories: 1100, prep: "20 min", popular: true, spicy: false, orders: 189, isNew: true },
  // PIZZA
  { id: 4, name: "Inferno Pizza", price: 22, category: "pizza", description: "Fiery nduja, ghost pepper honey, mozzarella di bufala, fresh basil, chili oil.", image: "images/pizza/inferno_pizza.jpg", rating: 4.8, calories: 920, prep: "18 min", popular: true, spicy: true, orders: 312 },
  { id: 5, name: "Margherita Luxe", price: 19, category: "pizza", description: "San Marzano tomato, 24-month aged buffalo mozzarella, fresh basil, premium EVOO.", image: "images/pizza/margherita_luxe.jpg", rating: 4.6, calories: 740, prep: "16 min", popular: false, spicy: false, orders: 201 },
  { id: 6, name: "Quattro Formaggi", price: 24, category: "pizza", description: "Gorgonzola, taleggio, aged parmesan, smoked mozzarella, black truffle cream base.", image: "images/pizza/quattro_formaggi.jpg", rating: 4.9, calories: 980, prep: "18 min", popular: true, spicy: false, orders: 267 },
  // DRINKS
  { id: 7, name: "Crimson Ritual", price: 14, category: "drinks", description: "Aged rum, blood orange, hibiscus, activated charcoal, dry ice presentation.", image: "images/drinks/crimson_cocktail.jpg", rating: 4.9, calories: 180, prep: "5 min", popular: true, spicy: false, orders: 423 },
  { id: 8, name: "Azure Dream", price: 12, category: "drinks", description: "Vodka, blue curaçao, elderflower, lychee, champagne foam, edible butterfly.", image: "images/drinks/azure_dream.jpg", rating: 4.7, calories: 160, prep: "5 min", popular: false, spicy: false, orders: 198, isNew: true },
  { id: 9, name: "Golden Elixir", price: 16, category: "drinks", description: "Japanese whisky, saffron syrup, ginger, 24k gold flakes, smoked rosemary.", image: "images/drinks/golden_elixir.jpg", rating: 5.0, calories: 200, prep: "6 min", popular: true, spicy: false, orders: 289 },
  { id: 10, name: "Emerald Refresh", price: 10, category: "drinks", description: "Cucumber, mint, matcha, sparkling water, honey, lime — a non-alcoholic luxury.", image: "images/drinks/emerald_refresh.jpg", rating: 4.5, calories: 80, prep: "4 min", popular: false, spicy: false, orders: 145, isVegan: true },
  // DESSERTS
  { id: 11, name: "Lava Obsidian", price: 16, category: "desserts", description: "Dark 72% chocolate lava cake, gold leaf, raspberry coulis, Madagascar vanilla.", image: "images/desserts/lava_cake.jpg", rating: 5.0, calories: 620, prep: "12 min", popular: true, spicy: false, orders: 398 },
  { id: 12, name: "Velvet Noir", price: 14, category: "desserts", description: "Black sesame cheesecake, activated charcoal crust, yuzu curd, compressed melon.", image: "images/desserts/velvet_noir.jpg", rating: 4.8, calories: 540, prep: "10 min", popular: false, spicy: false, orders: 234, isNew: true },
  { id: 13, name: "Galaxy Parfait", price: 13, category: "desserts", description: "Butterfly pea cream, cookie crumble, passion fruit, edible stars, cotton candy cloud.", image: "images/desserts/galaxy_parfait.jpg", rating: 4.7, calories: 480, prep: "8 min", popular: true, spicy: false, orders: 312 },
  // SEAFOOD
  { id: 14, name: "Lobster Royale", price: 48, category: "seafood", description: "Whole Nova Scotia lobster, saffron beurre blanc, caviar, micro herbs, gold butter.", image: "images/burgers/seafood_tower.jpg", rating: 5.0, calories: 780, prep: "25 min", popular: true, spicy: false, orders: 156 },
  // VEGAN
  { id: 15, name: "Garden Temple", price: 18, category: "vegan", description: "Heirloom tomato, micro greens, cashew ricotta, roasted beet, walnut vinaigrette.", image: "images/burgers/garden_vegan.jpg", rating: 4.6, calories: 420, prep: "10 min", popular: false, spicy: false, orders: 178, isVegan: true },
];

const REVIEWS = [
  { name: "Alexandra V.", meta: "Food Critic · 3 visits", text: "O2 redefines what dining can be. Every dish tells a story — the Truffle Beast left me speechless. This isn't a restaurant, it's an experience.", stars: 5, initial: "A" },
  { name: "Marcus Chen", meta: "Michelin Guide · Tokyo", text: "Rare to find a kitchen that balances innovation with soul. The chef's touch is evident in every bite. The Lava Obsidian is nothing short of transcendent.", stars: 5, initial: "M" },
  { name: "Sofia Laurent", meta: "Food Blogger · Paris", text: "The Crimson Ritual cocktail alone is worth the trip. The ambiance, the plating, the service — everything is curated to perfection. Absolute five stars.", stars: 5, initial: "S" },
  { name: "James Okafor", meta: "Regular Customer", text: "I've dined here 12 times and every visit feels like the first. The team remembers your preferences. This is what hospitality should feel like.", stars: 5, initial: "J" },
  { name: "Isabella Russo", meta: "Food Photographer", text: "Every single plate is photogenic. But beyond beauty, the flavors are extraordinary. The Quattro Formaggi pizza is my weekly ritual now.", stars: 5, initial: "I" },
  { name: "David Park", meta: "Tech CEO · San Francisco", text: "After 20 years dining worldwide, O2 cracked my top 3. The Golden Elixir, the Lobster Royale, and that view — an unforgettable evening.", stars: 5, initial: "D" },
];

const OFFERS = [
  { tag: "Limited Time", title: "Duo Inferno", desc: "Order any 2 pizzas and receive a complimentary Crimson Ritual cocktail for each guest.", discount: "30%", endDays: 2, endHours: 14, endMins: 30, color: "#B30000" },
  { tag: "Chef's Special", title: "Luxe Weekend", desc: "Saturday & Sunday only: enjoy 3-course prix fixe with wine pairing at an exceptional rate.", discount: "25%", endDays: 0, endHours: 8, endMins: 45, color: "#7A0000" },
  { tag: "Happy Hour", title: "Golden Hour", desc: "Every weekday 5–7PM: all signature cocktails at half price. Dress code applies.", discount: "50%", endDays: 0, endHours: 2, endMins: 0, color: "#4A0000" },
];

const GALLERY_ITEMS = [
  { img: "images/gallery/interior.jpg", label: "Interior" },
  { img: "images/gallery/food.jpg", label: "Cuisine" },
  { img: "images/gallery/kitchen.jpg", label: "Kitchen" },
  { img: "images/gallery/ambiance.jpg", label: "Ambiance" },
  { img: "images/gallery/bar.jpg", label: "Bar" },
  { img: "images/gallery/dessert.jpg", label: "Desserts" },
];

/* ==========================================
   STATE
   ========================================== */
let cart = [];
let activeFilter = 'all';
let searchQuery = '';
let sortMode = 'popular';
let cartOpen = false;
let musicPlaying = false;

/* ==========================================
   LOADER
   ========================================== */
function initLoader() {
  const loader = document.getElementById('loader');
  // Create smoke particles
  for (let i = 0; i < 8; i++) {
    const p = document.createElement('div');
    p.className = 'smoke-particle';
    const size = Math.random() * 100 + 60;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*90}%;
      bottom:${Math.random()*20}%;
      animation-duration:${Math.random()*3+2}s;
      animation-delay:${Math.random()*2}s;
    `;
    loader.appendChild(p);
  }
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2400);
}

/* ==========================================
   CUSTOM CURSOR
   ========================================== */
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  // Smooth ring follow
  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effects
  document.addEventListener('mouseover', e => {
    if (e.target.matches('a, button, .menu-card, .gallery-item, .filter-btn, .add-cart-btn')) {
      ring.classList.add('hovered');
    }
  });
  document.addEventListener('mouseout', () => ring.classList.remove('hovered'));
}

/* ==========================================
   SCROLL PROGRESS
   ========================================== */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* ==========================================
   NAVBAR
   ========================================== */
function initNavbar() {
  const nav = document.getElementById('navbar');
  const hamburger = document.querySelector('.nav-hamburger');
  const drawer = document.querySelector('.nav-drawer');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    drawer.classList.toggle('open');
    document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
  });

  drawer.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      drawer.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }, { passive: true });
}

/* ==========================================
   HERO EFFECTS
   ========================================== */
function initHero() {
  // Floating particles
  const container = document.querySelector('.hero-particles');
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 3;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      animation-duration:${Math.random()*8+6}s;
      animation-delay:${Math.random()*8}s;
      opacity:${Math.random()*0.5+0.1};
    `;
    container.appendChild(p);
  }

  // Mouse glow
  const glow = document.querySelector('.hero-mouse-glow');
  const hero = document.getElementById('hero');
  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    glow.style.left = (e.clientX - rect.left) + 'px';
    glow.style.top = (e.clientY - rect.top) + 'px';
  });
}

/* ==========================================
   STATS COUNTER
   ========================================== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const duration = 2000;
        const start = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = prefix + Math.round(target * eased).toLocaleString() + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

/* ==========================================
   MENU
   ========================================== */
function renderMenu() {
  const grid = document.getElementById('menu-grid');
  let items = [...MENU_ITEMS];

  // Filter
  if (activeFilter !== 'all') {
    items = items.filter(i => i.category === activeFilter);
  }

  // Search
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    items = items.filter(i =>
      i.name.toLowerCase().includes(q) ||
      i.description.toLowerCase().includes(q) ||
      i.category.toLowerCase().includes(q)
    );
  }

  // Sort
  if (sortMode === 'price-asc') items.sort((a,b) => a.price - b.price);
  else if (sortMode === 'price-desc') items.sort((a,b) => b.price - a.price);
  else if (sortMode === 'rating') items.sort((a,b) => b.rating - a.rating);
  else items.sort((a,b) => b.orders - a.orders); // popular

  if (items.length === 0) {
    grid.innerHTML = '<div class="no-results">No dishes found.</div>';
    return;
  }

  grid.innerHTML = items.map(item => `
    <div class="menu-card reveal" data-id="${item.id}" style="transition-delay:${items.indexOf(item)*0.05}s">
      <div class="card-img-wrap">
        <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.style.background='rgba(100,0,0,0.3)'">
        <div class="card-overlay"></div>
        <div class="card-badges">
          ${item.popular ? '<span class="badge badge-popular">★ Popular</span>' : ''}
          ${item.spicy ? '<span class="badge badge-spicy">🌶 Spicy</span>' : ''}
          ${item.isNew ? '<span class="badge badge-new">New</span>' : ''}
          ${item.isVegan ? '<span class="badge badge-vegan">🌿 Vegan</span>' : ''}
        </div>
        <div class="card-quick-view">
          <button class="quick-view-btn" onclick="openQuickView(${item.id})">Quick View</button>
        </div>
        <div class="live-activity">
          <span class="live-dot"></span>
          ${Math.floor(Math.random()*8)+2} ordered recently
        </div>
      </div>
      <div class="card-body">
        <div class="card-category">${item.category.toUpperCase()}</div>
        <div class="card-name">${item.name}</div>
        <div class="card-desc">${item.description}</div>
        <div class="card-meta">
          <span class="card-meta-item">⭐ ${item.rating}</span>
          <span class="card-meta-item">🔥 ${item.calories} cal</span>
          <span class="card-meta-item">⏱ ${item.prep}</span>
        </div>
        <div class="card-footer">
          <div>
            <div class="card-price">$${item.price}</div>
            <div class="card-price-sub">per serving</div>
          </div>
          <button class="add-cart-btn" onclick="addToCart(${item.id}, this)" title="Add to cart">+</button>
        </div>
      </div>
    </div>
  `).join('');

  // Re-observe for reveal
  observeReveal();
}

function initMenu() {
  renderMenu();

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderMenu();
    });
  });

  // Search
  document.getElementById('menu-search').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderMenu();
  });

  // Sort
  document.getElementById('menu-sort').addEventListener('change', e => {
    sortMode = e.target.value;
    renderMenu();
  });
}

/* ==========================================
   CART
   ========================================== */
/* ==========================================
   WHATSAPP ORDER SENDER
   ========================================== */
function sendOrderViaWhatsApp() {
  // ← Replace with your real WhatsApp number (country code, no + or spaces)
  const WHATSAPP_NUMBER = '970599000000';

  // Build message
  let itemsList = cart.map(c =>
    `• ${c.name} x${c.qty} — $${(c.price * c.qty).toFixed(2)}`
  ).join('\n');

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0).toFixed(2);

  const msg =
    `🛒 *New Order — O2 Restaurant*\n\n` +
    `${itemsList}\n\n` +
    `━━━━━━━━━━━━━━━\n` +
    `💰 *Total: $${total}*\n\n` +
    `_Please confirm my order. Thank you!_`;

  const waURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(waURL, '_blank');

  // Clear cart after sending
  showToast('Order sent via WhatsApp! ✅');
  cart = [];
  updateCartUI();
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
}

function addToCart(id, btn) {
  const item = MENU_ITEMS.find(i => i.id === id);
  if (!item) return;

  btn.textContent = '✓';
  btn.classList.add('added');
  setTimeout(() => { btn.textContent = '+'; btn.classList.remove('added'); }, 1500);

  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  updateCartUI();
  showToast(`${item.name} added to cart`);
}

function updateCartUI() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const countEl = document.getElementById('cart-count');
  countEl.textContent = count;
  countEl.className = count > 0 ? 'show' : '';

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.querySelector('.cart-total-val').textContent = '$' + total.toFixed(2);

  const itemsEl = document.querySelector('.cart-items');
  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
    return;
  }

  itemsEl.innerHTML = cart.map(c => `
    <div class="cart-item">
      <img src="${c.image}" alt="${c.name}" onerror="this.style.background='rgba(100,0,0,0.3)'">
      <div class="cart-item-info">
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-item-price">$${(c.price * c.qty).toFixed(2)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${c.id},-1)">−</button>
          <span class="qty-num">${c.qty}</span>
          <button class="qty-btn" onclick="changeQty(${c.id},1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${c.id})">×</button>
    </div>
  `).join('');
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
}

function initCart() {
  const fab = document.getElementById('cart-fab');
  const overlay = document.getElementById('cart-overlay');
  const sidebar = document.getElementById('cart-sidebar');
  const closeBtn = document.querySelector('.cart-close');

  const openCart = () => {
    sidebar.classList.add('open');
    overlay.classList.add('open');
  };
  const closeCart = () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  };

  fab.addEventListener('click', openCart);
  overlay.addEventListener('click', closeCart);
  closeBtn.addEventListener('click', closeCart);

  document.querySelector('.cart-checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Your cart is empty!');
      return;
    }
    sendOrderViaWhatsApp();
  });

  updateCartUI();
}

function showToast(msg) {
  const toast = document.getElementById('cart-toast');
  toast.querySelector('.toast-icon').textContent = '🛒';
  toast.querySelector('span:last-child').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ==========================================
   QUICK PREVIEW
   ========================================== */
function openQuickView(id) {
  const item = MENU_ITEMS.find(i => i.id === id);
  if (!item) return;

  const modal = document.getElementById('quick-preview');
  const card = modal.querySelector('.preview-card');

  card.innerHTML = `
    <img class="preview-img" src="${item.image}" alt="${item.name}" onerror="this.style.background='rgba(100,0,0,0.3)'">
    <div class="preview-body">
      <button class="preview-close" onclick="closeQuickView()">×</button>
      <div class="preview-cat">${item.category}</div>
      <div class="preview-name">${item.name}</div>
      <div class="preview-desc">${item.description}</div>
      <div class="preview-details">
        <span class="preview-detail">⭐ ${item.rating} Rating</span>
        <span class="preview-detail">🔥 ${item.calories} cal</span>
        <span class="preview-detail">⏱ ${item.prep}</span>
      </div>
      <div class="preview-footer">
        <div class="preview-price">$${item.price}</div>
        <button class="add-cart-btn" onclick="addToCart(${item.id}, this)">+</button>
      </div>
    </div>
  `;

  modal.classList.add('open');
}

function closeQuickView() {
  document.getElementById('quick-preview').classList.remove('open');
}

function initQuickPreview() {
  const modal = document.getElementById('quick-preview');
  modal.addEventListener('click', e => {
    if (e.target === modal) closeQuickView();
  });
}

/* ==========================================
   GALLERY
   ========================================== */
function initGallery() {
  const grid = document.querySelector('.gallery-grid');
  grid.innerHTML = GALLERY_ITEMS.map(item => `
    <div class="gallery-item reveal" data-img="${item.img}" data-label="${item.label}">
      <img src="${item.img}" alt="${item.label}" loading="lazy">
      <div class="gallery-item-overlay"><span>${item.label}</span></div>
    </div>
  `).join('');

  grid.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const lb = document.getElementById('lightbox');
      lb.querySelector('img').src = item.dataset.img;
      lb.classList.add('open');
    });
  });

  document.querySelector('.lightbox-close').addEventListener('click', () => {
    document.getElementById('lightbox').classList.remove('open');
  });
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target.id === 'lightbox') document.getElementById('lightbox').classList.remove('open');
  });

  observeReveal();
}

/* ==========================================
   REVIEWS
   ========================================== */
function initReviews() {
  const track = document.querySelector('.reviews-track');
  // Duplicate for seamless scroll
  const allReviews = [...REVIEWS, ...REVIEWS];
  track.innerHTML = allReviews.map(r => `
    <div class="review-card">
      <div class="review-stars">${'<span class="star">★</span>'.repeat(r.stars)}</div>
      <div class="review-text">"${r.text}"</div>
      <div class="review-author">
        <div class="review-avatar">${r.initial}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-meta">${r.meta}</div>
        </div>
      </div>
    </div>
  `).join('');
}

/* ==========================================
   OFFERS & COUNTDOWN
   ========================================== */
function initOffers() {
  const grid = document.querySelector('.offers-grid');
  grid.innerHTML = OFFERS.map((o, idx) => `
    <div class="offer-card reveal" style="transition-delay:${idx*0.1}s">
      <span class="offer-tag">${o.tag}</span>
      <div class="offer-discount">${o.discount}<span>OFF</span></div>
      <div class="offer-title">${o.title}</div>
      <div class="offer-desc">${o.desc}</div>
      <div class="offer-countdown" data-days="${o.endDays}" data-hours="${o.endHours}" data-mins="${o.endMins}">
        <div class="countdown-unit"><span class="countdown-num" data-type="d">${String(o.endDays).padStart(2,'0')}</span><span class="countdown-label">Days</span></div>
        <span class="countdown-sep">:</span>
        <div class="countdown-unit"><span class="countdown-num" data-type="h">${String(o.endHours).padStart(2,'0')}</span><span class="countdown-label">Hours</span></div>
        <span class="countdown-sep">:</span>
        <div class="countdown-unit"><span class="countdown-num" data-type="m">${String(o.endMins).padStart(2,'0')}</span><span class="countdown-label">Mins</span></div>
        <span class="countdown-sep">:</span>
        <div class="countdown-unit"><span class="countdown-num" data-type="s">00</span><span class="countdown-label">Secs</span></div>
      </div>
      <button class="btn-primary" onclick="document.getElementById('reservation').scrollIntoView({behavior:'smooth'})"><span>Claim Offer</span></button>
    </div>
  `).join('');

  // Countdown timers
  document.querySelectorAll('.offer-countdown').forEach(cd => {
    let total = parseInt(cd.dataset.days)*86400 + parseInt(cd.dataset.hours)*3600 + parseInt(cd.dataset.mins)*60;
    setInterval(() => {
      if (total <= 0) return;
      total--;
      const d = Math.floor(total/86400);
      const h = Math.floor((total%86400)/3600);
      const m = Math.floor((total%3600)/60);
      const s = total%60;
      cd.querySelector('[data-type="d"]').textContent = String(d).padStart(2,'0');
      cd.querySelector('[data-type="h"]').textContent = String(h).padStart(2,'0');
      cd.querySelector('[data-type="m"]').textContent = String(m).padStart(2,'0');
      cd.querySelector('[data-type="s"]').textContent = String(s).padStart(2,'0');
    }, 1000);
  });

  observeReveal();
}

/* ==========================================
   RESERVATION
   ========================================== */
function initReservation() {
  document.getElementById('res-form').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;

    // Collect form values
    const name     = form.querySelector('#res-name').value.trim();
    const phone    = form.querySelector('#res-phone').value.trim();
    const date     = form.querySelector('#res-date').value;
    const time     = form.querySelector('#res-time').value;
    const guests   = form.querySelector('#res-guests').value;
    const notes    = form.querySelector('#res-notes').value.trim();

    // --- 1. FORMSPREE: send data to your email ---
    // Replace YOUR_FORM_ID below with your real ID from formspree.io
    const FORMSPREE_ID = 'YOUR_FORM_ID';

    if (FORMSPREE_ID !== 'YOUR_FORM_ID') {
      fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name, phone, date, time, guests, notes })
      }).catch(err => console.warn('Formspree error:', err));
    }

    // --- 2. WHATSAPP: also send reservation as WhatsApp message ---
    const WHATSAPP_NUMBER = '970599000000'; // ← Replace with your real WhatsApp number (with country code, no +)
    const msg = `🍽️ *New Reservation — O2 Restaurant*\n\n` +
                `👤 Name: ${name}\n` +
                `📞 Phone: ${phone || 'Not provided'}\n` +
                `📅 Date: ${date}\n` +
                `⏰ Time: ${time}\n` +
                `👥 Guests: ${guests}\n` +
                `📝 Notes: ${notes || 'None'}\n\n` +
                `_Sent from O2 website_`;
    const waURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(waURL, '_blank');

    // Show success popup
    document.getElementById('res-success').classList.add('open');
    form.reset();
  });

  document.querySelector('.success-close').addEventListener('click', () => {
    document.getElementById('res-success').classList.remove('open');
  });
  document.getElementById('res-success').addEventListener('click', e => {
    if (e.target.id === 'res-success') document.getElementById('res-success').classList.remove('open');
  });
}

/* ==========================================
   AI MEAL SPOTLIGHT
   ========================================== */
function initSpotlight() {
  const el = document.getElementById('spotlight');
  document.querySelector('.spotlight-close').addEventListener('click', () => {
    el.classList.remove('visible');
    setTimeout(cycleSpotlight, 8000);
  });

  function cycleSpotlight() {
    const item = MENU_ITEMS[Math.floor(Math.random() * MENU_ITEMS.length)];
    el.querySelector('.spotlight-img').src = item.image;
    el.querySelector('.spotlight-name').textContent = item.name;
    el.querySelector('.spotlight-desc').textContent = `Chef recommends this tonight. ${item.description.slice(0,60)}...`;
    el.querySelector('.spotlight-price').textContent = '$' + item.price;
    el.classList.add('visible');
    setTimeout(() => {
      el.classList.remove('visible');
      setTimeout(cycleSpotlight, 3000);
    }, 7000);
  }

  setTimeout(cycleSpotlight, 5000);
}

/* ==========================================
   MUSIC TOGGLE
   ========================================== */
function initMusic() {
  const btn = document.getElementById('music-toggle');
  btn.addEventListener('click', () => {
    musicPlaying = !musicPlaying;
    btn.textContent = musicPlaying ? '🔊' : '🎵';
    btn.classList.toggle('playing', musicPlaying);
    showToast(musicPlaying ? 'Ambient music on' : 'Music paused');
  });
}

/* ==========================================
   REVEAL ON SCROLL
   ========================================== */
function observeReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
}

/* ==========================================
   3D CARD TILT
   ========================================== */
function initCardTilt() {
  document.addEventListener('mousemove', e => {
    document.querySelectorAll('.menu-card').forEach(card => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 0.8) {
        card.style.transform = `perspective(800px) rotateY(${dx*8}deg) rotateX(${-dy*8}deg) translateZ(4px)`;
      } else {
        card.style.transform = '';
      }
    });
  });

  document.addEventListener('mouseleave', () => {
    document.querySelectorAll('.menu-card').forEach(c => c.style.transform = '');
  });
}

/* ==========================================
   PARALLAX
   ========================================== */
function initParallax() {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroBg = document.querySelector('.hero-bg-img');
    if (heroBg) heroBg.style.transform = `scale(1.05) translateY(${scrollY * 0.3}px)`;
  }, { passive: true });
}

/* ==========================================
   SMOOTH SCROLL NAV
   ========================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ==========================================
   MOBILE NAV ACTIVE
   ========================================== */
function initMobileNav() {
  const items = document.querySelectorAll('.mobile-nav-item');
  window.addEventListener('scroll', () => {
    let current = '';
    document.querySelectorAll('section[id]').forEach(s => {
      if (window.scrollY >= s.offsetTop - 150) current = s.id;
    });
    items.forEach(item => {
      item.classList.toggle('active', item.dataset.section === current);
    });
  }, { passive: true });
}

/* ==========================================
   INIT ALL
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.overflow = 'hidden';

  initLoader();
  initCursor();
  initScrollProgress();
  initNavbar();
  initHero();
  initCounters();
  initMenu();
  initCart();
  initQuickPreview();
  initGallery();
  initReviews();
  initOffers();
  initReservation();
  initSpotlight();
  initMusic();
  initCardTilt();
  initParallax();
  initSmoothScroll();
  initMobileNav();
  observeReveal();
});

/* ==========================================
   THEME TOGGLE
   ========================================== */
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('o2-theme');
  if (saved === 'light') {
    document.body.classList.add('light-mode');
    btn.textContent = '☀️';
  }
  btn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    btn.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('o2-theme', isLight ? 'light' : 'dark');
  });
}

/* ==========================================
   SCROLL TO TOP
   ========================================== */
function initScrollTop() {
  const btn = document.getElementById('scroll-top');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ==========================================
   HERO BADGE LIVE COUNT
   ========================================== */
function initHeroLiveCount() {
  const el = document.getElementById('live-dining');
  if (!el) return;
  let base = Math.floor(Math.random() * 12) + 8;
  el.textContent = base;
  setInterval(() => {
    base += Math.floor(Math.random() * 3) - 1;
    base = Math.max(4, Math.min(24, base));
    el.textContent = base;
  }, 5000);
}

/* ==========================================
   PARALLAX FLOATING CARDS ON SCROLL
   ========================================== */
function initFloatingCards() {
  const cards = document.querySelectorAll('.floating-card');
  window.addEventListener('scroll', () => {
    const s = window.scrollY;
    cards.forEach((card, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      card.style.transform += ` translateY(${s * 0.05 * dir}px)`;
    });
  }, { passive: true });
}

/* ==========================================
   GALLERY FILTER
   ========================================== */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const items = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      items.forEach(item => {
        const match = filter === 'all' || item.dataset.label.toLowerCase() === filter;
        item.style.display = match ? 'block' : 'none';
      });
    });
  });
}

/* ==========================================
   MENU CARD HOVER LIVE ACTIVITY RANDOMIZER
   ========================================== */
function initLiveActivity() {
  setInterval(() => {
    document.querySelectorAll('.live-activity').forEach(el => {
      const n = Math.floor(Math.random() * 10) + 1;
      el.innerHTML = `<span class="live-dot"></span> ${n} ordered recently`;
    });
  }, 8000);
}

/* ==========================================
   NEWSLETTER FORM
   ========================================== */
function initNewsletter() {
  const btn = document.querySelector('.newsletter-btn');
  const input = document.querySelector('.newsletter-input');
  if (!btn || !input) return;
  btn.addEventListener('click', () => {
    if (!input.value.includes('@')) {
      showToast('Please enter a valid email');
      return;
    }
    showToast('Subscribed! Welcome to O2 ✨');
    input.value = '';
  });
}

/* ==========================================
   KEYBOARD SHORTCUTS
   ========================================== */
function initKeyboard() {
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeQuickView();
      document.getElementById('lightbox').classList.remove('open');
      document.getElementById('res-success').classList.remove('open');
      document.getElementById('quick-preview').classList.remove('open');
    }
    if (e.key === 'm' || e.key === 'M') {
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    }
    if (e.key === 'b' || e.key === 'B') {
      document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* ==========================================
   ANIMATED SECTION HEADINGS WITH SPLIT TEXT
   ========================================== */
function initHeadingAnimations() {
  document.querySelectorAll('.section-title').forEach(h => {
    h.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  });
}

/* ==========================================
   CARD RIPPLE EFFECT ON ADD TO CART
   ========================================== */
function addRipple(el, e) {
  const rect = el.getBoundingClientRect();
  const ripple = document.createElement('span');
  const size = Math.max(rect.width, rect.height);
  ripple.style.cssText = `
    position:absolute;
    width:${size}px;height:${size}px;
    left:${e.clientX - rect.left - size/2}px;
    top:${e.clientY - rect.top - size/2}px;
    background:rgba(255,255,255,0.2);
    border-radius:50%;
    transform:scale(0);
    animation:rippleAnim 0.5s ease-out;
    pointer-events:none;
  `;
  el.style.position = 'relative';
  el.style.overflow = 'hidden';
  el.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

// Inject ripple keyframe
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes rippleAnim { to { transform: scale(2.5); opacity: 0; } }`;
document.head.appendChild(rippleStyle);

document.addEventListener('click', e => {
  if (e.target.classList.contains('add-cart-btn')) {
    addRipple(e.target, e);
  }
});

/* ==========================================
   INTERSECTION OBSERVER FOR STATS SECTION
   ========================================== */
function initSectionGlow() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.boxShadow = '0 0 60px rgba(179,0,0,0.08)';
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('section').forEach(s => observer.observe(s));
}

/* ==========================================
   FAKE ORDER NOTIFICATION POPUP
   ========================================== */
const fakeNames = ["Ahmed", "Sara", "James", "Mia", "Carlos", "Yuki", "Emma", "Luca"];
const fakeDishes = ["Volcano Burger", "Truffle Beast", "Lava Obsidian", "Lobster Royale", "Crimson Ritual", "Golden Elixir"];

function initFakeOrderNotifications() {
  function showNotif() {
    const name = fakeNames[Math.floor(Math.random() * fakeNames.length)];
    const dish = fakeDishes[Math.floor(Math.random() * fakeDishes.length)];
    const mins = Math.floor(Math.random() * 5) + 1;

    const notif = document.createElement('div');
    notif.style.cssText = `
      position:fixed;bottom:${window.innerWidth > 768 ? 100 : 150}px;left:20px;
      background:rgba(10,4,4,0.95);border:1px solid rgba(255,59,59,0.2);
      border-radius:12px;padding:12px 16px;font-size:12px;z-index:1500;
      backdrop-filter:blur(10px);box-shadow:0 10px 40px rgba(0,0,0,0.4);
      display:flex;align-items:center;gap:10px;max-width:260px;
      animation:slideInLeft 0.4s ease;
    `;
    notif.innerHTML = `
      <span style="font-size:20px">🍽️</span>
      <div>
        <div style="font-weight:600;color:#fff">${name} just ordered</div>
        <div style="color:rgba(255,59,59,0.9);font-size:11px">${dish} · ${mins}m ago</div>
      </div>
    `;

    const styleEl = document.createElement('style');
    styleEl.textContent = `@keyframes slideInLeft { from { transform: translateX(-120%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`;
    document.head.appendChild(styleEl);

    document.body.appendChild(notif);
    setTimeout(() => {
      notif.style.transition = 'opacity 0.4s, transform 0.4s';
      notif.style.opacity = '0';
      notif.style.transform = 'translateX(-120%)';
      setTimeout(() => notif.remove(), 400);
    }, 4000);
  }

  // First one after 6s, then random intervals
  setTimeout(showNotif, 6000);
  setInterval(showNotif, 18000 + Math.random() * 10000);
}

/* ==========================================
   HERO TYPING EFFECT (TAGLINE)
   ========================================== */
function initTypingEffect() {
  const taglines = [
    "Where every meal is a masterpiece, every moment a memory.",
    "A cinematic dining experience unlike anything else.",
    "Flavor that transcends the ordinary.",
    "Crafted with obsession. Served with elegance.",
  ];
  const el = document.querySelector('.hero-tagline');
  if (!el) return;

  let i = 0, charIdx = 0, deleting = false;

  function type() {
    const current = taglines[i];
    if (!deleting) {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 3000);
        return;
      }
      setTimeout(type, 40);
    } else {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        i = (i + 1) % taglines.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 20);
    }
  }

  setTimeout(type, 2500);
}

/* ==========================================
   MENU SEARCH HIGHLIGHT
   ========================================== */
function highlightSearch(text, query) {
  if (!query) return text;
  const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(re, '<mark style="background:rgba(255,59,59,0.3);color:inherit;border-radius:2px;padding:0 2px">$1</mark>');
}

/* ==========================================
   APPLY ALL EXTRAS TO EXISTING INIT
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
  // These run after the main DOMContentLoaded above
  setTimeout(() => {
    initTheme();
    initScrollTop();
    initHeroLiveCount();
    initNewsletter();
    initKeyboard();
    initHeadingAnimations();
    initSectionGlow();
    initFakeOrderNotifications();
    initTypingEffect();
    initGalleryFilter();
    initLiveActivity();
  }, 100);
}, { once: false });
