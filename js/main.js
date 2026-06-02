/* ===================================
   SVESTON WATCHES - MAIN JAVASCRIPT
   =================================== */

// ===== GLOBAL VARIABLES =====
let allProducts = loadProductsFromStorage();
let filteredProducts = [...allProducts];
let cart = JSON.parse(localStorage.getItem('svestonCart')) || [];
let currentSlide = 0;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    filteredProducts = [...allProducts];
    loadProducts();
    updateCartUI();
    setupEventListeners();
    setupUserAuth();
    startSlider();
    applyCategoryFromUrl();
}

function getNormalizedCurrentUser() {
    const rawSession = localStorage.getItem('currentUser');
    if (!rawSession) return null;

    try {
        const session = JSON.parse(rawSession);
        const users = JSON.parse(localStorage.getItem('svestonUsers')) || [];
        const matchedUser = users.find(user => user.email === session.email);
        const resolvedIsAdmin = matchedUser ? !!matchedUser.isAdmin : (session.email === 'admin@sveston.com');
        const normalizedSession = { ...session, isAdmin: resolvedIsAdmin };
        localStorage.setItem('currentUser', JSON.stringify(normalizedSession));
        return normalizedSession;
    } catch (error) {
        console.error('Failed to normalize current user session:', error);
        return null;
    }
}

function loadProductsFromStorage() {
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

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Filter listeners
    document.getElementById('categoryFilter').addEventListener('change', applyFilters);
    document.getElementById('priceFilter').addEventListener('change', applyFilters);
    document.getElementById('resetBtn').addEventListener('click', resetFilters);
    
    // Search
    document.getElementById('searchBtn').addEventListener('click', performSearch);
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') performSearch();
    });
    
    // Newsletter
    document.getElementById('newsletterForm').addEventListener('submit', handleNewsletterSubmit);
    
    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Modal add to cart
    document.getElementById('modalAddToCartBtn').addEventListener('click', addModalProductToCart);
    
    // Indicator clicks
    document.querySelectorAll('.indicator').forEach((btn, index) => {
        btn.addEventListener('click', () => goToSlide(index));
    });

    const homeLink = document.getElementById('homeLink');
    if (homeLink) {
        homeLink.addEventListener('click', () => {
            clearCategoryFilterAndUrl('#hero');
        });
    }

    const allProductsLink = document.getElementById('allProductsLink');
    if (allProductsLink) {
        allProductsLink.addEventListener('click', () => {
            clearCategoryFilterAndUrl('#products');
        });
    }
}

function applyCategoryFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    if (!category) return;

    const categoryFilter = document.getElementById('categoryFilter');
    if (!categoryFilter) return;

    const validCategories = ['Men', 'Women', 'Smart'];
    if (validCategories.includes(category)) {
        categoryFilter.value = category;
        applyFilters();
    } else {
        clearCategoryFilterAndUrl(window.location.hash || '#hero');
    }
}

// ===== PRODUCT RENDERING =====
function loadProducts() {
    displayProducts(allProducts);
}

function displayProducts(productsToDisplay) {
    const container = document.getElementById('productsContainer');
    const noProducts = document.getElementById('noProducts');
    
    // Store current filtered products
    filteredProducts = [...productsToDisplay];
    
    if (productsToDisplay.length === 0) {
        container.innerHTML = '';
        noProducts.style.display = 'block';
        return;
    }
    
    noProducts.style.display = 'none';
    container.innerHTML = '';
    
    productsToDisplay.forEach(product => {
        const discountPercent = calculateDiscount(product.price, product.oldPrice);
        const ratingStars = generateStars(product.rating);
        const productCard = document.createElement('div');
        productCard.className = 'col-12 col-sm-6 col-lg-3';
        productCard.innerHTML = `
            <div class="product-card">
                <a class="product-link" href="product.html?id=${product.id}" aria-label="View ${product.name}">
                    <div class="product-image-wrapper">
                        <img src="${product.image}" alt="${product.name}" class="product-image">
                        ${discountPercent > 0 ? `<div class="discount-badge">-${discountPercent}%</div>` : ''}
                        ${product.stock < 10 ? `<div class="stock-badge">Limited Stock</div>` : ''}
                    </div>
                </a>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h5 class="product-name">
                        <a class="product-link" href="product.html?id=${product.id}">${product.name}</a>
                    </h5>
                    <div class="product-rating mb-2">
                        <span class="stars">${ratingStars}</span>
                        <span class="rating-text">★ ${product.rating} (${product.reviews})</span>
                    </div>
                    <div class="product-price-wrapper">
                        <span class="product-price">Rs. ${formatPrice(product.price)}</span>
                        <span class="product-old-price">Rs. ${formatPrice(product.oldPrice)}</span>
                    </div>
                    <div class="product-actions">
                        <button class="btn-add-cart" onclick="addToCart(${product.id})" title="Add to Cart">
                            <i class="fas fa-shopping-cart me-1"></i>Cart
                        </button>
                        <button class="btn-quick-view" onclick="openQuickView(${product.id})" title="Quick View">
                            <i class="fas fa-eye me-1"></i>View
                        </button>
                        <button class="btn-wishlist" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(productCard);
    });
}

// ===== FILTERING & SORTING =====
function applyFilters() {
    let filtered = [...allProducts];
    
    // Category filter
    const category = document.getElementById('categoryFilter').value;
    if (category) {
        filtered = filtered.filter(p => p.category === category);
    }

    updateCategoryParamInUrl(category);
    
    // Price filter (sorting)
    const priceSort = document.getElementById('priceFilter').value;
    if (priceSort === 'low-high') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (priceSort === 'high-low') {
        filtered.sort((a, b) => b.price - a.price);
    }
    
    displayProducts(filtered);
}

function resetFilters() {
    document.getElementById('categoryFilter').value = '';
    document.getElementById('priceFilter').value = '';
    clearCategoryParamFromUrl();
    loadProducts();
}

function clearCategoryParamFromUrl() {
    const url = new URL(window.location.href);
    url.searchParams.delete('category');
    history.replaceState(null, '', url.pathname + url.hash);
}

function updateCategoryParamInUrl(category) {
    const url = new URL(window.location.href);
    if (category) {
        url.searchParams.set('category', category);
    } else {
        url.searchParams.delete('category');
    }
    const hash = url.hash || '#products';
    history.replaceState(null, '', url.pathname + url.search + hash);
}

function clearCategoryFilterAndUrl(hash) {
    document.getElementById('categoryFilter').value = '';
    document.getElementById('priceFilter').value = '';
    const url = new URL(window.location.href);
    url.searchParams.delete('category');
    const nextHash = hash || url.hash || '#hero';
    history.replaceState(null, '', url.pathname + nextHash);
    loadProducts();
}

function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        loadProducts();
        return;
    }
    
    const results = allProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    
    displayProducts(results);
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('searchModal'));
    if (modal) modal.hide();
    
    // Clear search input
    document.getElementById('searchInput').value = '';
}

// ===== QUICK VIEW MODAL =====
function openQuickView(productId) {
    const product = allProducts.find(p => p.id === productId);
    
    if (!product) return;
    
    const discountPercent = calculateDiscount(product.price, product.oldPrice);
    const ratingStars = generateStars(product.rating);
    
    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductCategory').textContent = `Category: ${product.category}`;
    document.getElementById('modalProductRating').innerHTML = `
        <span class="stars" style="color: var(--brand-gold);">${ratingStars}</span>
        <span style="color: var(--text-secondary); font-size: 0.9rem;">★ ${product.rating} (${product.reviews} reviews)</span>
    `;
    document.getElementById('modalProductPrice').textContent = `Rs. ${formatPrice(product.price)}`;
    document.getElementById('modalProductOldPrice').textContent = `Rs. ${formatPrice(product.oldPrice)}`;
    document.getElementById('modalProductDescription').textContent = product.description;
    document.getElementById('modalProductQuantity').value = 1;
    
    // Store product ID for modal add to cart
    document.getElementById('modalAddToCartBtn').dataset.productId = productId;
    
    const modal = new bootstrap.Modal(document.getElementById('quickViewModal'));
    modal.show();
}

// ===== CART FUNCTIONALITY =====
function addToCart(productId, quantity = 1) {
    const product = allProducts.find(p => p.id === productId);
    
    if (!product) return;
    
    // Check if product already exists in cart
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
    
    saveCart();
    updateCartUI();
    showCartNotification();
}

function addModalProductToCart() {
    const productId = parseInt(document.getElementById('modalAddToCartBtn').dataset.productId);
    const quantity = parseInt(document.getElementById('modalProductQuantity').value);
    
    if (quantity > 0) {
        addToCart(productId, quantity);
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('quickViewModal'));
        modal.hide();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateCartItemQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        if (quantity > 0) {
            item.quantity = quantity;
        } else {
            removeFromCart(productId);
            return;
        }
    }
    
    saveCart();
    updateCartUI();
}

function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
    
    // Update cart items display
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-center text-muted">Your cart is empty</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">Rs. ${formatPrice(item.price)}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span style="width: 30px; text-align: center;">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove item">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
    
    // Update cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = `Rs. ${formatPrice(total)}`;
}

function saveCart() {
    localStorage.setItem('svestonCart', JSON.stringify(cart));
}

function showCartNotification() {
    // Create a simple toast notification
    const notification = document.createElement('div');
    notification.className = 'alert alert-success alert-dismissible fade show';
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    notification.innerHTML = `
        <strong>Success!</strong> Product added to cart.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ===== HERO SLIDER =====
function startSlider() {
    // Auto-slide every 5 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % 3;
        updateSlider();
    }, 5000);
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

function updateSlider() {
    // Update slides
    document.querySelectorAll('.hero-slide').forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === currentSlide) {
            slide.classList.add('active');
        }
    });
    
    // Update indicators
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        indicator.classList.remove('active');
        if (index === currentSlide) {
            indicator.classList.add('active');
        }
    });
}

// ===== NAVBAR SCROLL EFFECT =====
function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// ===== NEWSLETTER SUBSCRIPTION =====
function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById('newsletterEmail').value.trim();
    
    // Simple email validation
    if (validateEmail(email)) {
        // Show success message
        const form = document.getElementById('newsletterForm');
        const originalHTML = form.innerHTML;
        form.innerHTML = `
            <div class="alert alert-success mb-0">
                <i class="fas fa-check-circle me-2"></i>
                Thank you for subscribing!
            </div>
        `;
        
        // Reset after 2 seconds
        setTimeout(() => {
            form.innerHTML = originalHTML;
            document.getElementById('newsletterForm').reset();
            setupEventListeners(); // Re-attach listener
        }, 2000);
    }
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed`;
    notification.style.cssText = 'top: 80px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>${message}`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== CHECKOUT FUNCTIONS =====
function updateCheckoutSummary() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('checkoutSubtotal').textContent = `Rs. ${formatPrice(total)}`;
    document.getElementById('checkoutTotal').textContent = `Rs. ${formatPrice(total)}`;
}

function completeCheckout() {
    // Get form data
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const country = document.getElementById('country').value;
    const shipping = document.querySelector('input[name="shipping"]:checked').value;
    const payment = document.querySelector('input[name="payment"]:checked').value;
    const notes = document.getElementById('notes').value;
    const terms = document.getElementById('terms').checked;
    
    // Validation
    if (!fullName || !email || !phone || !address || !city || !country) {
        showNotification('Please fill in all required fields', 'danger');
        return;
    }
    
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'danger');
        return;
    }
    
    if (!terms) {
        showNotification('Please agree to Terms & Conditions', 'danger');
        return;
    }
    
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'danger');
        return;
    }
    
    // Create order object
    const order = {
        id: 'ORD' + Date.now(),
        date: new Date().toLocaleDateString(),
        customer: {
            name: fullName,
            email: email,
            phone: phone,
            address: address,
            city: city,
            country: country
        },
        shipping: shipping,
        payment: payment,
        notes: notes,
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    // Save order to localStorage
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Show success message
    showNotification('✓ Order placed successfully! Order ID: ' + order.id, 'success');
    
    // Clear cart
    cart = [];
    localStorage.setItem('svestonCart', JSON.stringify(cart));
    updateCartUI();
    
    // Close modal and form
    const checkoutModal = bootstrap.Modal.getInstance(document.getElementById('checkoutModal'));
    checkoutModal.hide();
    
    // Reset form
    document.getElementById('checkoutForm').reset();
}

// Listen for modal open to update checkout summary
document.addEventListener('DOMContentLoaded', function() {
    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal) {
        checkoutModal.addEventListener('show.bs.modal', updateCheckoutSummary);
    }
});

// ===== UTILITY FUNCTIONS =====
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function calculateDiscount(currentPrice, oldPrice) {
    if (oldPrice <= currentPrice) return 0;
    return Math.round(((oldPrice - currentPrice) / oldPrice) * 100);
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '⯨';
    return stars;
}

// ===== WISHLIST MANAGEMENT =====
let wishlisted = JSON.parse(localStorage.getItem('svestonWishlist')) || [];

function toggleWishlist(productId) {
    const wishlistBtn = event.target.closest('.btn-wishlist');
    const index = wishlisted.indexOf(productId);
    
    if (index > -1) {
        wishlisted.splice(index, 1);
        wishlistBtn.classList.remove('active');
        showNotification('Removed from Wishlist');
    } else {
        wishlisted.push(productId);
        wishlistBtn.classList.add('active');
        showNotification('Added to Wishlist');
    }
    
    localStorage.setItem('svestonWishlist', JSON.stringify(wishlisted));
}

// ===== SMOOTH SCROLL FOR ANCHORS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== RESPONSIVE NAV COLLAPSE =====
document.querySelectorAll('.navbar-nav a').forEach(link => {
    link.addEventListener('click', () => {
        const navbarToggle = document.querySelector('.navbar-toggler');
        if (window.innerWidth < 992 && navbarToggle.offsetParent !== null) {
            navbarToggle.click();
        }
    });
});

// ===== USER AUTHENTICATION SYSTEM =====
function setupUserAuth() {
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (userMenuBtn && userDropdown) {
        // Toggle dropdown menu
        userMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.classList.toggle('show');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function() {
            userDropdown.classList.remove('show');
        });
        
        // Update user menu based on session
        updateUserMenu();
    }
    
    // Logout button
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogout();
        });
    }
}

function updateUserMenu() {
    const user = getNormalizedCurrentUser();
    const loggedOutMenu = document.getElementById('loggedOutMenu');
    const loggedInMenu = document.getElementById('loggedInMenu');
    const adminPanelLink = document.getElementById('adminPanelLink');
    
    if (user) {
        // Show logged in menu
        if (loggedOutMenu) loggedOutMenu.style.display = 'none';
        if (loggedInMenu) loggedInMenu.style.display = 'block';
        
        // Update user info
        const userName = document.getElementById('userName');
        const userEmail = document.getElementById('userEmail');
        
        if (userName) userName.textContent = user.name;
        if (userEmail) userEmail.textContent = user.email;
        if (adminPanelLink) adminPanelLink.style.display = user.isAdmin ? 'flex' : 'none';
    } else {
        // Show logged out menu
        if (loggedOutMenu) loggedOutMenu.style.display = 'block';
        if (loggedInMenu) loggedInMenu.style.display = 'none';
        if (adminPanelLink) adminPanelLink.style.display = 'none';
    }
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    showNotification('✓ Logged out successfully', 'success');
    setTimeout(() => {
        updateUserMenu();
        location.reload();
    }, 1000);
}

console.log('✓ Sveston Watches - JavaScript initialized successfully');
