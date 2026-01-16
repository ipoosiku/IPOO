// Load products from localStorage
let products = JSON.parse(localStorage.getItem('products')) || [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('imageUrl').addEventListener('input', function() {
        validateUrl(this.value);
    });
}

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    
    if (products.length === 0) {
        grid.innerHTML = '<div class="empty-state">No products added yet. Start by adding one above!</div>';
        return;
    }
    
    grid.innerHTML = products.map((product, index) => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.imageUrl}" alt="${product.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect fill=%22%23ddd%22 width=%22200%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23999%22 font-size=%2214%22%3EImage Error%3C/text%3E%3C/svg%3E'">
            </div>
            <div class="product-info">
                <div class="product-name">[ID: ${product.id}] ${product.name}</div>
                <div class="product-meta">
                    <strong>${product.brand}</strong> • ${product.category}
                </div>
                <div class="product-price">
                    <strong>KSh ${product.costPrice}</strong> → <span class="selling-price">KSh ${product.sellingPrice}</span>
                </div>
                <div class="product-url">${product.imageUrl}</div>
                <div class="product-actions">
                    <button class="btn-small btn-copy" onclick="copyUrl(${index})">📋 Copy URL</button>
                    <button class="btn-small btn-delete" onclick="deleteProduct(${index})">🗑️ Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

function addProduct() {
    const id = document.getElementById('productId').value.trim();
    const name = document.getElementById('productName').value.trim();
    const brand = document.getElementById('brand').value.trim();
    const category = document.getElementById('category').value;
    const imageUrl = document.getElementById('imageUrl').value.trim();
    const costPrice = document.getElementById('costPrice').value.trim();
    const sellingPrice = document.getElementById('sellingPrice').value.trim();

    // Validation
    if (!id || !name || !imageUrl || !costPrice || !sellingPrice) {
        alert('❌ Please fill in all fields');
        return;
    }

    if (!isValidUrl(imageUrl)) {
        alert('❌ Please enter a valid image URL');
        return;
    }

    if (isNaN(costPrice) || isNaN(sellingPrice)) {
        alert('❌ Please enter valid prices');
        return;
    }

    const product = {
        id,
        name,
        brand,
        category,
        imageUrl,
        costPrice: parseInt(costPrice),
        sellingPrice: parseInt(sellingPrice),
        addedAt: new Date().toLocaleString()
    };

    products.push(product);
    localStorage.setItem('products', JSON.stringify(products));
    
    // Clear form
    clearForm();
    renderProducts();
    alert('✅ Product added successfully!');
}

function deleteProduct(index) {
    if (confirm('Are you sure you want to delete this product?')) {
        products.splice(index, 1);
        localStorage.setItem('products', JSON.stringify(products));
        renderProducts();
    }
}

function copyUrl(index) {
    const url = products[index].imageUrl;
    navigator.clipboard.writeText(url).then(() => {
        alert('✅ Image URL copied to clipboard!');
    }).catch(() => {
        alert('❌ Failed to copy URL');
    });
}

function clearForm() {
    document.getElementById('productId').value = '';
    document.getElementById('productName').value = '';
    document.getElementById('brand').value = '';
    document.getElementById('imageUrl').value = '';
    document.getElementById('costPrice').value = '';
    document.getElementById('sellingPrice').value = '';
    document.getElementById('urlStatus').textContent = '';
}

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

function validateUrl(url) {
    const status = document.getElementById('urlStatus');
    if (url) {
        if (isValidUrl(url)) {
            status.textContent = '✅ Valid URL';
            status.className = 'image-status success';
        } else {
            status.textContent = '❌ Invalid URL format';
            status.className = 'image-status error';
        }
    } else {
        status.textContent = '';
    }
}

// Export products as JSON
function exportProducts() {
    const dataStr = JSON.stringify(products, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `products-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
}

// Import products from JSON
function importProducts(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const imported = JSON.parse(e.target.result);
            if (Array.isArray(imported)) {
                products = imported;
                localStorage.setItem('products', JSON.stringify(products));
                renderProducts();
                alert('✅ Products imported successfully!');
            } else {
                alert('❌ Invalid JSON format');
            }
        } catch (error) {
            alert('❌ Error parsing JSON: ' + error.message);
        }
    };
    reader.readAsText(file);
}
