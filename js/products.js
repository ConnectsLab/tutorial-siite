// Logic for catalog list page (products.html)

document.addEventListener('DOMContentLoaded', () => {
  initProductsPage();
});

function initProductsPage() {
  const container = document.getElementById('products-catalog-container');
  const searchInput = document.getElementById('search-input');
  const sortSelect = document.getElementById('sort-select');
  const pillsContainer = document.getElementById('category-pills');

  if (!container || !window.products) return;

  // State Management
  let activeCategory = 'all';
  let searchQuery = '';
  let sortBy = 'featured';

  // Read URL query parameter for category (e.g. products.html?category=Audio)
  const urlParams = new URLSearchParams(window.location.search);
  const categoryParam = urlParams.get('category');
  if (categoryParam) {
    activeCategory = categoryParam;
    // Highlight the active pill and un-highlight others
    const pills = pillsContainer.querySelectorAll('.category-pill');
    pills.forEach(pill => {
      if (pill.dataset.category === categoryParam) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });
  }

  // Initial render
  updateProductsDisplay();

  /* ==========================================================================
     EVENT LISTENERS
     ========================================================================== */
  
  // Category Pills
  pillsContainer.addEventListener('click', (e) => {
    const pill = e.target.closest('.category-pill');
    if (!pill) return;

    // Toggle active classes
    pillsContainer.querySelectorAll('.category-pill').forEach(btn => btn.classList.remove('active'));
    pill.classList.add('active');

    activeCategory = pill.dataset.category;
    updateProductsDisplay();
  });

  // Search Input (with debounce-like feel)
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    updateProductsDisplay();
  });

  // Sort Selection
  sortSelect.addEventListener('change', (e) => {
    sortBy = e.target.value;
    updateProductsDisplay();
  });

  // Delegated Add to Cart click
  container.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-to-cart-btn');
    if (!addBtn) return;

    const id = parseInt(addBtn.dataset.id, 10);
    addProductToCart(id);
  });

  /* ==========================================================================
     FILTER, SORT, & RENDER CORE LOGIC
     ========================================================================== */
  function updateProductsDisplay() {
    // 1. Filter
    let items = window.products.filter(product => {
      const matchCategory = (activeCategory === 'all' || product.category === activeCategory);
      const matchSearch = (
        product.name.toLowerCase().includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery)
      );
      return matchCategory && matchSearch;
    });

    // 2. Sort
    if (sortBy === 'price-low') {
      items.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      items.sort((a, b) => b.price - a.price);
    } // 'featured' retains natural array indexing

    // 3. Render
    container.innerHTML = '';
    
    if (items.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 0; color: var(--text-secondary);">
          <svg style="width: 48px; height: 48px; margin-bottom: 16px; opacity: 0.5;" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h3>No Gadgets Found</h3>
          <p style="margin-top: 8px;">Try modifying your query or category filters.</p>
        </div>
      `;
      return;
    }

    items.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-image-container">
          <span class="product-tag">${product.category}</span>
          ${product.imageSvg}
        </div>
        <div class="product-details">
          <h3 class="product-title">${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-footer">
            <span class="product-price">$${product.price.toFixed(2)}</span>
            <button class="btn add-to-cart-btn" data-id="${product.id}">
              <svg style="width:18px;height:18px;" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.5v15m7.5-7.5h-15" />
              </svg> Add
            </button>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  /* ==========================================================================
     CART MANIPULATION LOGIC
     ========================================================================== */
  function addProductToCart(productId) {
    const product = window.products.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart(); // loaded from main.js
    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        category: product.category,
        quantity: 1
      });
    }

    saveCart(cart); // saved and badge updated via main.js
    showToast(`Added ${product.name} to cart!`);
  }
}
