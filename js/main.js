// Global state helpers and core layout functions

// Initialize elements on load
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  updateCartBadge();
  highlightActiveLink();
});

/* ==========================================================================
   THEME TOGGLE LOGIC
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  // Check LocalStorage or default to dark
  const currentTheme = localStorage.getItem('theme') || 'dark';
  
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
  } else {
    document.body.classList.remove('light-theme');
  }

  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const newTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
  });
}

/* ==========================================================================
   MOBILE NAVIGATION MENU
   ========================================================================== */
function initMobileMenu() {
  const menuToggleBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  
  if (!menuToggleBtn || !navLinks) return;

  menuToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    navLinks.classList.toggle('active');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && e.target !== menuToggleBtn) {
      navLinks.classList.remove('active');
    }
  });
}

/* ==========================================================================
   ACTIVE NAVIGATION LINK HIGHLIGHTING
   ========================================================================== */
function highlightActiveLink() {
  const links = document.querySelectorAll('.nav-links a');
  const currentPath = window.location.pathname;
  const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === pageName) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ==========================================================================
   SHOPPING CART PERSISTENCE UTILITIES
   ========================================================================== */
function getCart() {
  try {
    const cartData = localStorage.getItem('shopping_cart');
    return cartData ? JSON.parse(cartData) : [];
  } catch (error) {
    console.error('Failed to parse cart storage', error);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem('shopping_cart', JSON.stringify(cart));
    updateCartBadge();
  } catch (error) {
    console.error('Failed to save cart storage', error);
  }
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;

  const cart = getCart();
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  badge.textContent = totalItems;
  
  // Bounce animation if items exist
  if (totalItems > 0) {
    badge.style.display = 'flex';
    badge.classList.remove('bounce');
    // Trigger reflow to restart animation
    void badge.offsetWidth;
    badge.classList.add('bounce');
  } else {
    badge.style.display = 'none';
  }
}

/* ==========================================================================
   TOAST NOTIFICATION COMPONENT
   ========================================================================== */
function showToast(message) {
  // Check if a toast container already exists
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  // Inside layout: Icon + Text
  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <span>${message}</span>
  `;

  // Show
  toast.classList.add('show');

  // Hide after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
