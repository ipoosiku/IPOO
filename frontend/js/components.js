/* ═══════════════════════════════════════════════════════════════ */
/* IPOO COMPONENTS */
/* ═══════════════════════════════════════════════════════════════ */

// Toast Notifications
function showToast(message, type = 'info', duration = 3000) {
  store.setToast(message, type, 0);

  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = '✓';
  if (type === 'error') icon = '✕';
  if (type === 'info') icon = 'i';

  toast.innerHTML = `
    <span class="toast-icon" style="font-weight: bold; font-size: 18px;">${icon}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close">✕</button>
  `;

  container.appendChild(toast);

  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 200);
  });

  if (duration > 0) {
    setTimeout(() => {
      if (toast.parentNode) {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 200);
      }
    }, duration);
  }
}

// Loading Modal
function showLoading() {
  document.getElementById('loading-modal').style.display = 'flex';
}

function hideLoading() {
  document.getElementById('loading-modal').style.display = 'none';
}

// Product Card Component
function createProductCard(product, onSelect = null) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <img src="${product.primary_image || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22100%22 height=%22100%22/%3E%3C/svg%3E'}" 
         alt="${product.product_name}" class="product-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22100%22 height=%22100%22/%3E%3C/svg%3E'">
    <div class="product-info">
      <div class="product-brand">${product.brand || 'Brand'}</div>
      <div class="product-name">${product.product_name}</div>
      <div class="product-price">KSh ${product.selling_price.toLocaleString()}</div>
    </div>
  `;

  if (onSelect) {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => onSelect(product));
  }

  return card;
}

// Order Card Component
function createOrderCard(order) {
  const statusColors = {
    pending: '#D97706',
    confirmed: '#3B82F6',
    delivered: '#10B981',
    cancelled: '#DC2626',
  };

  const card = document.createElement('div');
  card.className = 'card';
  card.style.cursor = 'pointer';
  card.innerHTML = `
    <div class="flex-between" style="margin-bottom: 12px;">
      <div>
        <p style="color: #6B7280; font-size: 12px; margin: 0;">Order #${order.id}</p>
        <p style="font-weight: bold; font-size: 14px; margin: 4px 0 0 0;">${order.items?.length || 0} items</p>
      </div>
      <span class="badge badge-primary" style="background: ${statusColors[order.status] || '#FF6B00'}22; color: ${statusColors[order.status] || '#FF6B00'};">
        ${order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
      </span>
    </div>
    <div class="flex-between">
      <span style="color: #6B7280; font-size: 12px;">KSh ${order.total_price?.toLocaleString() || 0}</span>
      <span style="color: #6B7280; font-size: 12px;">→</span>
    </div>
  `;

  card.addEventListener('click', () => {
    store.setCurrentOrder(order);
    router.go('orderDetail');
  });

  return card;
}

// Category Card Component  
function createCategoryCard(category, onSelect = null) {
  const card = document.createElement('div');
  card.className = 'card';
  card.style.cursor = 'pointer';
  card.style.textAlign = 'center';
  card.innerHTML = `
    <div style="font-size: 40px; margin-bottom: 12px;">${category.icon || '📦'}</div>
    <p style="font-weight: bold; font-size: 14px; margin: 0;">${category.category_name}</p>
  `;

  if (onSelect) {
    card.addEventListener('click', () => onSelect(category));
  }

  return card;
}

// Empty State Component
function createEmptyState(icon, title, description, actionText = null, onAction = null) {
  const container = document.createElement('div');
  container.className = 'text-center';
  container.style.padding = '60px 20px';
  container.innerHTML = `
    <div style="font-size: 64px; margin-bottom: 16px;">${icon}</div>
    <h3 style="font-size: 18px; font-weight: bold; margin: 0 0 8px 0;">${title}</h3>
    <p style="color: #6B7280; margin: 0 0 24px 0; font-size: 14px;">${description}</p>
    ${actionText ? `<button class="btn btn-primary">${actionText}</button>` : ''}
  `;

  if (actionText && onAction) {
    container.querySelector('button').addEventListener('click', onAction);
  }

  return container;
}

// Form Validation
function validatePhone(phone) {
  // Kenyan phone format: +254XXXXXXXXX or 0XXXXXXXXX (second digit must be 7 or 1)
  return /^(\+254|0)(7|1)\d{8}$/.test(phone.replace(/\s/g, ''));
}

function validatePIN(pin) {
  return /^[0-9]{4}$/.test(pin);
}

function validateOTP(otp) {
  return /^[0-9]{4}$/.test(otp);
}

// Format currency
function formatCurrency(amount) {
  return `KSh ${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

// Format date
function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Debounce function for search
function debounce(fn, delay = 300) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}
