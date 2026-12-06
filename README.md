# 🏛️ Lumière Estates | Ultra-Luxury Real Estate Web Application

An award-winning, high-conversion, responsive luxury real estate web platform crafted with modern web standards, **Tailwind CSS**, and **GSAP (GreenSock) with ScrollTrigger & Lenis smooth scroll**.

---

## 🌟 Key Highlights & Architectural Features

### 1. 🎬 GSAP 3.12+ & ScrollTrigger Animation Suite
- **Page-Load Intro Timeline**: Cinematic preloader with gold line progress bar sequencing into the header drop, badge reveal, line-by-line headline text mask, and search bar float-in.
- **Line-by-Line Headline Mask Reveal**: Elegant text reveals using overflow-hidden wrapper masks with power4 easing.
- **ScrollTrigger Reveals**: Batch stagger triggers for property cards, category cards, advisory services, and team agents.
- **Subtle Parallax**: Depth-enhancing parallax on hero media and editorial imagery.
- **Animated Numerical Counters**: Real-time numerical counting on transaction values, client satisfaction, and years of market mastery.
- **Pinned Horizontal Showcase**: Interactive horizontal scroll gallery displaying flagship trophy residences with smooth scrubbing.
- **Magnetic Buttons**: Dynamic cursor tracking on CTA buttons (`.btn-magnetic`).
- **Sticky Smart Navbar**: Automatically conceals on scroll-down and reveals with frosted glass backdrop on scroll-up.
- **Smooth Inertia Scrolling**: Powered by **Lenis** integrated directly into the GSAP ticker.

---

### 2. 🌐 Complete Bilingual Support (English & Bengali)
- **Instant 1-Click Toggle (`EN | বাং`)**: Translates all navigation links, headlines, property descriptions, categories, counters, testimonials, advisory services, and interactive forms.
- **Typography & Fonts**:
  - **Bangla**: Google Font **Hind Siliguri** (`'Hind Siliguri', sans-serif`) with full support for Bengali typography and numerals.
  - **English Headings**: **Cormorant Garamond** (ultra-luxurious editorial serif).
  - **English Body**: **Plus Jakarta Sans** (clean, crisp, modern sans-serif).

---

### 3. 🌗 Light & Dark Mode Palette
- **Dark Mode (Default)**: Deep obsidian navy (`#070B14`, `#0B1120`), frosted glass cards, and warm burnished gold accents (`#D4AF37`, `#F5DE98`).
- **Light Mode**: Warm ivory / cream background (`#FAF8F5`), crisp white cards, rich navy typography (`#0B1320`), and gilded bronze highlights.
- **Persistent State**: Automatically stored in `localStorage`.

---

### 4. 💱 Multi-Currency Display (BDT ৳ / USD $)
- One-click currency converter toggle that automatically recalculates property valuations between **Bangladeshi Taka (Crores)** and **US Dollars ($)**.

---

### 5. 🔍 Interactive Search & Filter System
- Live search filtering by:
  - **Location query** (e.g., Gulshan 2, Baridhara Diplomatic Zone, Banani, Dhanmondi, Purbachal, Uttara).
  - **Asset type** (Penthouses, Waterfront Villas, Luxury Apartments, Commercial Towers, Prime Land).
  - **Price tiers**.
- Interactive category tabs and modal inspection view with verified amenity checklists and direct WhatsApp inquiry triggers.

---

## 🚀 Quick Start Guide

### Option 1: One-Click Windows Launcher
Double-click `start.bat` in the project root. It will launch the local server and open `http://localhost:3000` in your default browser.

### Option 2: Using Node.js
```bash
# Start the built-in zero-dependency server
npm start
# Or
node server.js
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Option 3: Direct File Access
You can also open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).

---

## 📁 Project Structure

```
Realestate 1/
├── index.html          # Semantic, accessible HTML5 structure with all 9+ sections
├── css/
│   └── styles.css      # Luxury glassmorphism, gold gradients, animations & fonts
├── js/
│   ├── data.js         # Master bilingual data store (EN & BN) & verified properties
│   ├── animations.js   # GSAP timelines, ScrollTrigger, Lenis sync, magnetic effects
│   └── app.js          # App state, theme/lang switches, search, filtering, modals
├── server.js           # Lightweight zero-dependency Node.js HTTP server
├── start.bat           # 1-click launcher for Windows
├── package.json        # Project metadata and run scripts
└── README.md           # Documentation & feature overview
```

---

## 🛡️ Performance & Accessibility
- **Performance**: 60fps animations animating only `transform` and `opacity`.
- **Accessibility**: Semantic HTML5 tags (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), aria labels, keyboard navigation, and full compliance with `prefers-reduced-motion`.
- **Image Resilience**: High-definition curated Unsplash architecture photography with fallback error handlers.
