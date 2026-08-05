const products = [
  {
    id: 1,
    name: "AeroSound Max",
    category: "Audio",
    price: 199.99,
    description: "Hybrid active noise-canceling headphones with 40-hour battery life and high-fidelity audio drivers.",
    imageSvg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="product-icon">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 9l1.054 3.162A1 1 0 019.102 13.5H7.5a1.5 1.5 0 00-1.5 1.5v2.25A1.5 1.5 0 007.5 18.75h.882a2.25 2.25 0 002.25-2.25v-.882A2.25 2.25 0 008.382 13.5H7.5M15 9l-1.054 3.162A1 1 0 0014.898 13.5h1.602a1.5 1.5 0 011.5 1.5v2.25a1.5 1.5 0 01-1.5 1.5h-.882a2.25 2.25 0 01-2.25-2.25v-.882a2.25 2.25 0 012.25-2.25h.882M12 2.25A9.75 9.75 0 002.25 12v1.5a3 3 0 003 3h.75a3 3 0 003-3V12c0-1.657 1.343-3 3-3s3 1.343 3 3v1.5a3 3 0 003 3h.75a3 3 0 003-3V12A9.75 9.75 0 0012 2.25z" />
    </svg>`
  },
  {
    id: 2,
    name: "Chronos Watch v3",
    category: "Wearables",
    price: 249.99,
    description: "Sleek smartwatch featuring an always-on AMOLED display, integrated GPS, and advanced health metrics tracking.",
    imageSvg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="product-icon">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 2v4m0 12v4M8 4.5l8 15M16 4.5l-8 15" />
    </svg>`
  },
  {
    id: 3,
    name: "KeyCraft Pro",
    category: "Productivity",
    price: 159.99,
    description: "Compact hot-swappable mechanical keyboard featuring tactile brown switches and full-spectrum RGB lighting.",
    imageSvg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="product-icon">
      <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h12A2.25 2.25 0 0120.25 6v12A2.25 2.25 0 0118 20.25H6A2.25 2.25 0 013.75 18V6zM6 7.5h1.5m-1.5 3h1.5m-1.5 3h1.5m-1.5 3h12m-9-9h1.5m-1.5 3h1.5m-1.5 3h1.5m1.5-6h1.5m-1.5 3h1.5m-1.5 3h1.5m1.5-6H18m-1.5 3H18m-1.5 3H18" />
    </svg>`
  },
  {
    id: 4,
    name: "SyncBuds Wireless",
    category: "Audio",
    price: 89.99,
    description: "Ultra-lightweight true wireless earbuds with seamless device pairing and immersive spatial audio.",
    imageSvg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="product-icon">
      <path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
    </svg>`
  },
  {
    id: 5,
    name: "OmniSphere Hub",
    category: "Smart Home",
    price: 119.99,
    description: "Voice-controlled smart speaker and home automation controller featuring premium 360-degree sound.",
    imageSvg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="product-icon">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 18.75a6 6 0 100-12 6 6 0 000 12z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 2.25v3.75m0 12v3.75M2.25 12h3.75m12 0h3.75" />
    </svg>`
  },
  {
    id: 6,
    name: "Nexus VR Elite",
    category: "Wearables",
    price: 499.99,
    description: "Standalone virtual reality headset with dual 4K resolution lenses and ergonomic motion controllers.",
    imageSvg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="product-icon">
      <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12c0-3.58 2.003-6.693 4.953-8.243a.75.75 0 01.996.346l1.246 2.493a1.5 1.5 0 001.342.829h2.926a1.5 1.5 0 001.342-.829l1.246-2.493a.75.75 0 01.996-.346C20.247 5.307 22.25 8.42 22.25 12a.75.75 0 01-.447.683l-3.585 1.793a3 3 0 01-2.684 0l-3.068-1.534a1.5 1.5 0 00-1.342 0l-3.068 1.534a3 3 0 01-2.684 0L2.697 12.683A.75.75 0 012.25 12z" />
    </svg>`
  },
  {
    id: 7,
    name: "GlideGlide Mouse",
    category: "Productivity",
    price: 79.99,
    description: "Ergonomic wireless mouse with customizable thumb scrolls and rapid charge dual-connectivity.",
    imageSvg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="product-icon">
      <path stroke-linecap="round" stroke-linejoin="round" d="M15 15l-6 6m0 0l-3-3m3 3V9a6 6 0 0112 0v6a6 6 0 01-6 6h-3z" />
    </svg>`
  },
  {
    id: 8,
    name: "Aura Smart Lamp",
    category: "Smart Home",
    price: 64.99,
    description: "Ambient desktop light featuring millions of color presets and syncing compatibility with monitors.",
    imageSvg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="product-icon">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M3 12h2.25m.386-6.364l1.591 1.591M12 18.75a6.75 6.75 0 100-13.5 6.75 6.75 0 000 13.5z" />
    </svg>`
  }
];

// Export product data if running in a module context, otherwise attach to window
if (typeof module !== 'undefined' && module.exports) {
  module.exports = products;
} else {
  window.products = products;
}
