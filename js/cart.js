// Logic for cart management page (cart.html)

document.addEventListener('DOMContentLoaded', () => {
  initCartPage();
});

function initCartPage() {
  const emptyView = document.getElementById('empty-cart-view');
  const activeView = document.getElementById('active-cart-view');
  const rowsContainer = document.getElementById('cart-rows-container');
  
  const subtotalEl = document.getElementById('summary-subtotal');
  const taxEl = document.getElementById('summary-tax');
  const totalEl = document.getElementById('summary-total');
  const discountEl = document.getElementById('summary-discount');
  const promoRow = document.getElementById('promo-row');
  
  const promoForm = document.getElementById('promo-form');
  const promoInput = document.getElementById('promo-input');

  if (!emptyView || !activeView || !rowsContainer) return;

  // Local State
  let cart = [];
  let isPromoApplied = localStorage.getItem('promo_applied') === 'true';

  renderCart();

  /* ==========================================================================
     CORE RENDERING LOGIC
     ========================================================================== */
  function renderCart() {
    cart = getCart(); // defined in main.js

    if (cart.length === 0) {
      activeView.style.display = 'none';
      emptyView.style.display = 'block';
      return;
    }

    emptyView.style.display = 'none';
    activeView.style.display = 'grid';

    rowsContainer.innerHTML = '';

    cart.forEach(item => {
      // Find matching product in database to render the graphic (imageSvg)
      const dbProduct = window.products ? window.products.find(p => p.id === item.id) : null;
      const svgGraphic = dbProduct ? dbProduct.imageSvg : `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        </svg>
      `;

      const row = document.createElement('div');
      row.className = 'cart-item-row';
      row.innerHTML = `
        <!-- Info Column -->
        <div class="cart-item-info">
          <div class="cart-item-img">
            ${svgGraphic}
          </div>
          <div>
            <h3 class="cart-item-name">${item.name}</h3>
            <span class="cart-item-cat">${item.category}</span>
          </div>
        </div>
        
        <!-- Price Column -->
        <div data-label="Price">$${item.price.toFixed(2)}</div>
        
        <!-- Quantity Column -->
        <div data-label="Quantity">
          <div class="cart-item-qty-control">
            <button class="qty-btn minus-qty" data-id="${item.id}">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 12h-15" />
              </svg>
            </button>
            <span style="font-weight: 600; min-width: 20px; text-align: center;">${item.quantity}</span>
            <button class="qty-btn plus-qty" data-id="${item.id}">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </button>
          </div>
        </div>
        
        <!-- Subtotal & Remove Column -->
        <div data-label="Total" style="text-align: right; font-weight: 700; display: flex; align-items: center; justify-content: flex-end; gap: 16px;">
          <span>$${(item.price * item.quantity).toFixed(2)}</span>
          <button class="cart-item-remove-btn remove-item" data-id="${item.id}" aria-label="Remove item">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
          </button>
        </div>
      `;
      rowsContainer.appendChild(row);
    });

    calculateTotals();
  }

  /* ==========================================================================
     PRICING MATH
     ========================================================================== */
  function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    let discount = 0;
    if (isPromoApplied) {
      discount = subtotal * 0.15;
      promoRow.style.display = 'flex';
      discountEl.textContent = `-$${discount.toFixed(2)}`;
    } else {
      promoRow.style.display = 'none';
    }

    const netAmount = subtotal - discount;
    const tax = netAmount * 0.08; // 8% sales tax estimate
    const total = netAmount + tax;

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    taxEl.textContent = `$${tax.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;
  }

  /* ==========================================================================
     EVENT LISTENERS ON ROWS
     ========================================================================== */
  rowsContainer.addEventListener('click', (e) => {
    // Plus
    const plusBtn = e.target.closest('.plus-qty');
    if (plusBtn) {
      const id = parseInt(plusBtn.dataset.id, 10);
      modifyQty(id, 1);
      return;
    }

    // Minus
    const minusBtn = e.target.closest('.minus-qty');
    if (minusBtn) {
      const id = parseInt(minusBtn.dataset.id, 10);
      modifyQty(id, -1);
      return;
    }

    // Remove
    const removeBtn = e.target.closest('.remove-item');
    if (removeBtn) {
      const id = parseInt(removeBtn.dataset.id, 10);
      removeItem(id);
    }
  });

  function modifyQty(id, delta) {
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity < 1) {
      removeItem(id);
    } else {
      saveCart(cart);
      renderCart();
    }
  }

  function removeItem(id) {
    const item = cart.find(p => p.id === id);
    const itemName = item ? item.name : 'Item';
    
    cart = cart.filter(p => p.id !== id);
    saveCart(cart);
    renderCart();
    
    showToast(`Removed ${itemName} from cart.`);
  }

  /* ==========================================================================
     PROMO CODE ENTRY
     ========================================================================== */
  promoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = promoInput.value.trim().toUpperCase();

    if (code === 'TECH15') {
      if (isPromoApplied) {
        showToast('Promo code already active.');
        return;
      }
      isPromoApplied = true;
      localStorage.setItem('promo_applied', 'true');
      calculateTotals();
      showToast('15% off discount applied successfully!');
      promoInput.value = '';
    } else if (code === '') {
      showToast('Please enter a coupon code.');
    } else {
      showToast('Invalid promo code.');
    }
  });
}
