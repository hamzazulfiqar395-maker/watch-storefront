// ===== WISHLIST PAGE SCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    checkUserLogin();
    displayWishlist();
});

function checkUserLogin() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        alert('Please login first!');
        window.location.href = 'login.html';
    }
}

function displayWishlist() {
    const wishlisted = JSON.parse(localStorage.getItem('svestonWishlist')) || [];
    const wishlistContainer = document.getElementById('wishlistContainer');
    const emptyWishlist = document.getElementById('emptyWishlist');

    if (wishlisted.length === 0) {
        emptyWishlist.style.display = 'block';
        wishlistContainer.innerHTML = '';
        return;
    }

    emptyWishlist.style.display = 'none';

    let html = '<div class="row">';
    
    wishlisted.forEach(productId => {
        const product = products.find(p => p.id === productId);
        if (product) {
            html += `
                <div class="col-md-6 col-lg-4 mb-4">
                    <div class="card product-card h-100 border-0 shadow-sm">
                        <div class="product-image-wrapper">
                            <img src="${product.image}" class="card-img-top product-image" alt="${product.name}">
                            ${product.badge ? `<span class="badge bg-danger position-absolute top-0 start-0 m-2">${product.badge}</span>` : ''}
                            <div class="product-overlay">
                                <button class="btn btn-warning btn-sm" onclick="addToCart(${product.id})">
                                    <i class="fas fa-shopping-cart"></i> Add to Cart
                                </button>
                            </div>
                        </div>
                        <div class="card-body">
                            <h6 class="card-title product-name">${product.name}</h6>
                            <p class="product-category text-muted small">${product.category} Watches</p>
                            
                            <div class="d-flex justify-content-between align-items-center mb-2">
                                <div class="product-rating">
                                    <span class="text-warning"><i class="fas fa-star"></i> ${product.rating}</span>
                                    <span class="text-muted small">(${product.reviews})</span>
                                </div>
                                ${product.stock > 0 ? `<span class="badge bg-success">In Stock</span>` : `<span class="badge bg-danger">Out of Stock</span>`}
                            </div>

                            <div class="product-price mb-3">
                                <span class="price-current fw-bold">Rs. ${product.price.toLocaleString()}</span>
                                <span class="price-old text-muted text-decoration-line-through">Rs. ${product.oldPrice.toLocaleString()}</span>
                            </div>

                            <button class="btn btn-outline-danger btn-sm w-100" onclick="removeFromWishlist(${product.id})">
                                <i class="fas fa-trash"></i> Remove from Wishlist
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }
    });

    html += '</div>';
    wishlistContainer.innerHTML = html;
}

function addToCart(productId) {
    const cart = JSON.parse(localStorage.getItem('svestonCart')) || [];
    const product = products.find(p => p.id === productId);

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('svestonCart', JSON.stringify(cart));
    showNotification('✓ Added to cart!', 'success');
}

function removeFromWishlist(productId) {
    const wishlisted = JSON.parse(localStorage.getItem('svestonWishlist')) || [];
    const index = wishlisted.indexOf(productId);
    
    if (index > -1) {
        wishlisted.splice(index, 1);
        localStorage.setItem('svestonWishlist', JSON.stringify(wishlisted));
        showNotification('✓ Removed from wishlist', 'success');
        displayWishlist();
    }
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
