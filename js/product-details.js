// ===== PRODUCT DETAILS PAGE SCRIPT =====
const allProducts = getProductsFromStorage();

document.addEventListener('DOMContentLoaded', function() {
    renderProductDetails();
});

function getProductsFromStorage() {
    try {
        const savedProducts = JSON.parse(localStorage.getItem('svestonProducts'));
        if (Array.isArray(savedProducts) && savedProducts.length > 0) {
            return savedProducts;
        }
    } catch (error) {
        console.error('Failed to parse svestonProducts from localStorage:', error);
    }

    const defaultProducts = products.map(product => ({ ...product }));
    localStorage.setItem('svestonProducts', JSON.stringify(defaultProducts));
    return defaultProducts;
}

function renderProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    const productId = parseInt(idParam, 10);

    if (!productId || Number.isNaN(productId)) {
        showProductNotFound();
        return;
    }

    const product = allProducts.find(p => p.id === productId);
    if (!product) {
        showProductNotFound();
        return;
    }

    const discountPercent = calculateDiscount(product.price, product.oldPrice);
    const ratingStars = generateStars(product.rating);

    document.getElementById('breadcrumbProduct').textContent = product.name;
    document.getElementById('productImage').src = product.image;
    document.getElementById('productImage').alt = product.name;
    document.getElementById('productCategory').textContent = `${product.category} Watches`;
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productRating').innerHTML = `
        <span class="stars" style="color: var(--brand-gold);">${ratingStars}</span>
        <span class="text-muted small ms-2">(${product.reviews} reviews)</span>
    `;
    document.getElementById('productPrice').textContent = `Rs. ${formatPrice(product.price)}`;

    const oldPriceEl = document.getElementById('productOldPrice');
    if (product.oldPrice && product.oldPrice > product.price) {
        oldPriceEl.textContent = `Rs. ${formatPrice(product.oldPrice)}`;
        oldPriceEl.style.display = 'inline';
    } else {
        oldPriceEl.style.display = 'none';
    }

    document.getElementById('productDescription').textContent = product.description;

    const badgeEl = document.getElementById('productBadge');
    const badgeText = product.badge || (discountPercent > 0 ? `-${discountPercent}%` : '');
    if (badgeText) {
        badgeEl.textContent = badgeText;
        badgeEl.style.display = 'inline-block';
    } else {
        badgeEl.style.display = 'none';
    }

    const stockEl = document.getElementById('productStock');
    if (product.stock > 0) {
        stockEl.textContent = `In Stock (${product.stock})`;
        stockEl.className = 'badge bg-success';
    } else {
        stockEl.textContent = 'Out of Stock';
        stockEl.className = 'badge bg-danger';
    }

    const addToCartBtn = document.getElementById('addToCartBtn');
    addToCartBtn.addEventListener('click', function() {
        const qty = parseInt(document.getElementById('productQuantity').value, 10) || 1;
        if (qty < 1) return;
        addToCart(product.id, qty);
    });

    document.getElementById('productDetails').style.display = 'flex';
}

function showProductNotFound() {
    document.getElementById('productNotFound').style.display = 'block';
    document.getElementById('productDetails').style.display = 'none';
}

function addToCart(productId, quantity = 1) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem('svestonCart')) || [];
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    localStorage.setItem('svestonCart', JSON.stringify(cart));
    showNotification(`Added ${quantity} item(s) to cart.`, 'success');
}

function showNotification(message, type = 'info') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const toastHeader = toast.querySelector('.toast-header');
    const icon = toastHeader.querySelector('i');

    if (toast && toastMessage) {
        toastMessage.textContent = message;
        toastHeader.className = 'toast-header';

        if (type === 'success') {
            toastHeader.classList.add('bg-success', 'text-white');
            icon.className = 'fas fa-check-circle text-white me-2';
        } else if (type === 'danger') {
            toastHeader.classList.add('bg-danger', 'text-white');
            icon.className = 'fas fa-exclamation-circle text-white me-2';
        } else if (type === 'warning') {
            toastHeader.classList.add('bg-warning');
            icon.className = 'fas fa-exclamation-triangle text-dark me-2';
        } else {
            toastHeader.classList.add('bg-info', 'text-white');
            icon.className = 'fas fa-info-circle text-white me-2';
        }

        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();
    }
}

function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function calculateDiscount(currentPrice, oldPrice) {
    if (!oldPrice || oldPrice <= currentPrice) return 0;
    return Math.round(((oldPrice - currentPrice) / oldPrice) * 100);
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '&#9733;'.repeat(fullStars);
    if (hasHalfStar) stars += '&#9733;';
    return stars;
}
