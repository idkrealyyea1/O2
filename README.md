# O2 — Premium Restaurant Website

A futuristic luxury restaurant website built with pure HTML, CSS, and JavaScript. No frameworks. No backend. Deploy instantly to GitHub Pages.

## ✨ Features

### Design
- Glassmorphism UI with blur effects
- Deep red & white luxury color palette
- Custom animated cursor with glow
- Animated loading screen
- Scroll progress bar
- Dark / Light theme toggle

### Hero Section
- Cinematic full-screen hero with animated background
- Floating 3D food preview cards
- Animated particle system
- Mouse-follow glow effect
- Live guest counter
- Typing tagline animation

### Menu System
- 15 dishes across 6 categories
- Live search (name, ingredient, category)
- Category filter buttons
- Sort: Popular / Rating / Price
- 3D card tilt on mouse hover
- Quick-view modal on hover
- Add to cart with ripple animation
- Live "X ordered recently" badges
- Popular / Spicy / New / Vegan badges

### Cart
- Slide-in cart sidebar
- Quantity controls
- Animated cart counter FAB
- Toast notifications
- Order placement confirmation

### Chef Section
- Full chef profile with bio
- Animated statistics
- Award badges
- Signature dishes list

### Gallery
- Masonry grid layout
- Category filter
- Hover blur reveal effect
- Fullscreen lightbox

### Special Offers
- Live countdown timers (Days / Hours / Mins / Secs)
- Neon pulse glow animation
- Discount badge

### Reviews
- Infinite auto-scrolling carousel
- Pauses on hover
- Glass review cards with star ratings

### Reservation
- Full booking form with validation
- Animated success modal

### Extra Premium Features
- AI Meal Spotlight (auto-cycles every 7s)
- Fake order notifications (social proof)
- Theme toggle (dark/light)
- Music toggle button
- Keyboard shortcuts (M = menu, B = book, ESC = close)
- Scroll-to-top button
- Animated stats counter
- Scroll reveal animations
- Newsletter form
- Mobile bottom navigation

## 📁 Folder Structure

```
O2/
├── index.html          ← Main HTML (semantic, accessible)
├── style.css           ← All styles (2400+ lines, CSS variables)
├── script.js           ← All JS (modular, no frameworks)
├── README.md           ← This file
└── images/
    ├── hero_bg.jpg
    ├── about_bg.jpg
    ├── restaurant_bg.jpg
    ├── burgers/        ← volcano_burger, classic_smash, truffle_beast, seafood_tower, garden_vegan
    ├── pizza/          ← inferno_pizza, margherita_luxe, quattro_formaggi
    ├── drinks/         ← crimson_cocktail, azure_dream, golden_elixir, emerald_refresh
    ├── desserts/       ← lava_cake, velvet_noir, galaxy_parfait
    ├── gallery/        ← interior, food, kitchen, ambiance, bar, dessert
    └── team/           ← chef_main
```

## 🚀 Getting Started

1. **Download** the zip and extract it
2. **Replace** the placeholder images in `/images/` with real food photos
3. **Edit** the `MENU_ITEMS` array in `script.js` to add your real dishes
4. **Update** contact info, hours, and address in `index.html`
5. **Deploy** to GitHub Pages, Netlify, or any static host

## ✏️ Customization

### Add a menu item (in script.js):
```js
{ id: 16, name: "My Dish", price: 20, category: "burgers",
  description: "Description here.", image: "images/burgers/my_dish.jpg",
  rating: 4.8, calories: 700, prep: "15 min", popular: true, spicy: false, orders: 100 }
```

### Change colors (in style.css):
```css
:root {
  --red-mid: #B30000;      /* Main red */
  --red-bright: #FF3B3B;   /* Accent red */
}
```

## 🌐 Deployment

**GitHub Pages:** Push to repo → Settings → Pages → Deploy from main branch  
**Netlify:** Drag & drop the O2 folder into netlify.com/drop  
**Vercel:** `vercel --prod` in the O2 folder

## 📱 Responsive

Tested on mobile (375px+), tablet (768px+), and desktop (1440px+).

---

Built with ❤️ for extraordinary dining.

---

## 📲 WhatsApp & Form Setup (IMPORTANT — do this first!)

### 1. Set your WhatsApp number
Open `script.js` and find these two lines (there are two — one for orders, one for reservations):

```js
const WHATSAPP_NUMBER = '970599000000';
```

Replace `970599000000` with your real number:
- Include country code (no `+` or spaces)
- Example for Jordan (+962): `962791234567`
- Example for Saudi (+966): `966501234567`
- Example for Palestine (+970): `970591234567`

### How it works
- **Cart orders** → customer clicks "Order via WhatsApp" → WhatsApp opens on their phone with a pre-written message listing all items + total → they hit Send → you receive it instantly
- **Reservations** → customer fills the form → WhatsApp opens with their booking details → they hit Send → you confirm manually

### 2. (Optional) Get email copies via Formspree
1. Go to [formspree.io](https://formspree.io) → sign up free
2. Create a new form → copy your Form ID (looks like `xabcdefg`)
3. In `script.js`, find:
   ```js
   const FORMSPREE_ID = 'YOUR_FORM_ID';
   ```
4. Replace `YOUR_FORM_ID` with your real ID
5. Now every reservation also gets emailed to you automatically
