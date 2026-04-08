// Global UI Interactions for F1 Streetwear

document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initMobileMenu();
  initCartBadge();
});

// Dark Mode Toggle
function initDarkMode() {
  const toggleBtn = document.getElementById('darkModeToggle');
  const body = document.body;
  
  // Check local storage for preference
  const isDark = localStorage.getItem('f1-darkMode') === 'true';
  if (isDark) {
    body.classList.add('dark-mode');
    if (toggleBtn) toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      const darkEnabled = body.classList.contains('dark-mode');
      localStorage.setItem('f1-darkMode', darkEnabled);
      
      if (darkEnabled) {
        toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
        showToast('Dark mode enabled');
      } else {
        toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
        showToast('Light mode enabled');
      }
    });
  }
}

// Mobile Menu Toggle
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('navMenu');
  
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }
}

// Global Cart Badge Initializer
function initCartBadge() {
  const cartBadge = document.getElementById('cartBadge');
  if (cartBadge) {
    let cartQty = localStorage.getItem('f1-cartQty') || 0;
    cartBadge.textContent = cartQty;
    if (cartQty <= 0) {
      cartBadge.style.display = 'none';
    } else {
      cartBadge.style.display = 'flex';
    }
  }
}

// Add to Cart Utility
window.addToCart = function(productName) {
  let cartQty = parseInt(localStorage.getItem('f1-cartQty')) || 0;
  cartQty++;
  localStorage.setItem('f1-cartQty', cartQty);
  
  const cartBadge = document.getElementById('cartBadge');
  if (cartBadge) {
    cartBadge.textContent = cartQty;
    cartBadge.style.display = 'flex';
  }
  
  showToast(`Added ${productName} to Cart`);
};

// Toast Notification Utility
window.showToast = function(message) {
  let container = document.getElementById('toastContainer');
  
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${message}</span>`;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    if (container.contains(toast)) {
       container.removeChild(toast);
    }
  }, 3500);
};

// Quick View Modal Logic
window.openQuickView = function(name, price, img, desc) {
  let modalOverlay = document.getElementById('quickViewModal');
  
  if (!modalOverlay) {
    modalOverlay = document.createElement('div');
    modalOverlay.id = 'quickViewModal';
    modalOverlay.className = 'modal-overlay';
    modalOverlay.innerHTML = `
      <div class="modal-content">
        <button class="close-modal" aria-label="Close" onclick="closeQuickView()"><i class="fas fa-times"></i></button>
        <div class="modal-img">
          <img id="qvImg" src="" alt="Product">
        </div>
        <div class="modal-info">
          <h2 id="qvName">Product Name</h2>
          <div class="modal-price" id="qvPrice">$0</div>
          <p class="modal-desc" id="qvDesc">Description</p>
          <button class="btn-primary" onclick="addToCart(document.getElementById('qvName').textContent); closeQuickView()">
            Add to Cart
          </button>
          <a href="product.html" class="btn-outline">View Details</a>
        </div>
      </div>
    `;
    document.body.appendChild(modalOverlay);
    
    // Close on outside click
    modalOverlay.addEventListener('click', (e) => {
      if(e.target === modalOverlay) closeQuickView();
    });
  }
  
  document.getElementById('qvImg').src = img;
  document.getElementById('qvName').textContent = name;
  document.getElementById('qvPrice').textContent = price;
  document.getElementById('qvDesc').textContent = desc || "Feel the speed and style with this premium F1-inspired streetwear piece. Designed for comfort and durability.";
  
  modalOverlay.classList.add('active');
};

window.closeQuickView = function() {
  const modalOverlay = document.getElementById('quickViewModal');
  if (modalOverlay) {
    modalOverlay.classList.remove('active');
  }
}
