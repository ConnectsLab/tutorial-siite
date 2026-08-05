// Logic for checkout page (checkout.html)

document.addEventListener('DOMContentLoaded', () => {
  initCheckoutPage();
});

function initCheckoutPage() {
  const activeView = document.getElementById('active-checkout-view');
  const emptyView = document.getElementById('empty-checkout-view');
  const itemsContainer = document.getElementById('checkout-items-summary');
  
  const subtotalEl = document.getElementById('checkout-subtotal');
  const taxEl = document.getElementById('checkout-tax');
  const totalEl = document.getElementById('checkout-total');
  const discountEl = document.getElementById('checkout-discount');
  const promoRow = document.getElementById('checkout-promo-row');
  
  const form = document.getElementById('checkout-form');
  const placeOrderBtn = document.getElementById('place-order-btn');
  const successModal = document.getElementById('success-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const orderNumberVal = document.getElementById('order-number-val');

  if (!activeView || !emptyView || !itemsContainer) return;

  // Local State
  let cart = getCart(); // defined in main.js
  let isPromoApplied = localStorage.getItem('promo_applied') === 'true';

  // 1. Initial State Check
  if (cart.length === 0) {
    activeView.style.display = 'none';
    emptyView.style.display = 'block';
    return;
  }

  activeView.style.display = 'grid';
  emptyView.style.display = 'none';

  // 2. Render Checkout Order Summary List & Pricing Details
  renderSummary();

  /* ==========================================================================
     CORE SUMMARY RENDERING
     ========================================================================== */
  function renderSummary() {
    itemsContainer.innerHTML = '';
    
    cart.forEach(item => {
      const row = document.createElement('div');
      row.className = 'checkout-item-compact';
      row.innerHTML = `
        <div class="checkout-item-compact-info">
          <span class="checkout-item-compact-name">${item.name}</span>
          <span class="checkout-item-compact-qty">Qty: ${item.quantity}</span>
        </div>
        <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
      `;
      itemsContainer.appendChild(row);
    });

    // Pricing math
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
     FORM VALIDATION RULES
     ========================================================================== */
  placeOrderBtn.addEventListener('click', () => {
    if (validateForm()) {
      // 1. Generate Order Number
      const randomNum = Math.floor(10000 + Math.random() * 90000);
      orderNumberVal.textContent = `#EP-${randomNum}`;

      // 2. Clear Cart State
      localStorage.removeItem('shopping_cart');
      localStorage.removeItem('promo_applied');
      updateCartBadge(); // refresh header badge count

      // 3. Show Success Modal
      successModal.classList.add('active');
    } else {
      showToast('Please check your shipping and payment entries.');
    }
  });

  // Modal continue shopping click
  modalCloseBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
    window.location.href = 'index.html';
  });

  /* ==========================================================================
     VALIDATION CORE FUNCTION
     ========================================================================== */
  function validateForm() {
    let isValid = true;

    // Helper functions for class toggles
    const checkRequired = (inputEl) => {
      const group = inputEl.closest('.form-group');
      if (inputEl.value.trim() === '') {
        setError(group);
        return false;
      } else {
        setSuccess(group);
        return true;
      }
    };

    const setError = (group) => {
      group.classList.remove('success');
      group.classList.add('error');
      isValid = false;
    };

    const setSuccess = (group) => {
      group.classList.remove('error');
      group.classList.add('success');
    };

    // 1. Email Address Validation
    const email = document.getElementById('email');
    if (checkRequired(email)) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        setError(email.closest('.form-group'));
      }
    }

    // 2. Shipping Details (Required)
    checkRequired(document.getElementById('fullname'));
    checkRequired(document.getElementById('address'));
    checkRequired(document.getElementById('city'));

    // Zip Code Validation (Required and 5 digits)
    const zip = document.getElementById('zipcode');
    if (checkRequired(zip)) {
      const zipRegex = /^\d{5}$/;
      if (!zipRegex.test(zip.value.trim())) {
        setError(zip.closest('.form-group'));
      }
    }

    // 3. Payment Details
    checkRequired(document.getElementById('cardname'));

    // Card Number Validation (16 digits)
    const cardNumber = document.getElementById('cardnumber');
    if (checkRequired(cardNumber)) {
      // Remove spaces or hyphens before matching 16 digits
      const sanitizedCard = cardNumber.value.replace(/[\s-]/g, '');
      const cardRegex = /^\d{16}$/;
      if (!cardRegex.test(sanitizedCard)) {
        setError(cardNumber.closest('.form-group'));
      } else {
        setSuccess(cardNumber.closest('.form-group'));
      }
    }

    // Expiration Date (MM/YY format)
    const expiry = document.getElementById('cardexpiry');
    if (checkRequired(expiry)) {
      const expiryRegex = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/;
      if (!expiryRegex.test(expiry.value.trim())) {
        setError(expiry.closest('.form-group'));
      }
    }

    // CVV Validation (3 digits)
    const cvv = document.getElementById('cardcvv');
    if (checkRequired(cvv)) {
      const cvvRegex = /^\d{3}$/;
      if (!cvvRegex.test(cvv.value.trim())) {
        setError(cvv.closest('.form-group'));
      }
    }

    return isValid;
  }
}
