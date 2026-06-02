let adminProducts = [];

document.addEventListener('DOMContentLoaded', function () {
    if (!ensureAdminAccess()) {
        return;
    }

    initializeCatalogStorage();
    adminProducts = getProducts();
    bindEvents();
    refreshAdminUI();
});

function ensureAdminAccess() {
    const session = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!session) {
        alert('Please login first.');
        window.location.href = 'login.html';
        return false;
    }

    const users = JSON.parse(localStorage.getItem('svestonUsers')) || [];
    const matchedUser = users.find(user => user.email === session.email);
    const resolvedIsAdmin = matchedUser ? !!matchedUser.isAdmin : (session.email === 'admin@sveston.com');

    if (!resolvedIsAdmin) {
        alert('Admin access only.');
        window.location.href = 'index.html';
        return false;
    }

    if (session.isAdmin !== resolvedIsAdmin) {
        localStorage.setItem('currentUser', JSON.stringify({ ...session, isAdmin: resolvedIsAdmin }));
    }

    return true;
}

function initializeCatalogStorage() {
    const saved = localStorage.getItem('svestonProducts');
    if (!saved) {
        localStorage.setItem('svestonProducts', JSON.stringify(products.map(p => ({ ...p }))));
    }
}

function bindEvents() {
    document.getElementById('productForm').addEventListener('submit', handleSaveProduct);
    document.getElementById('clearFormBtn').addEventListener('click', clearProductForm);
    document.getElementById('adminLogoutBtn').addEventListener('click', handleLogout);
    document.getElementById('resetCatalogBtn').addEventListener('click', resetCatalog);
}

function getProducts() {
    try {
        return JSON.parse(localStorage.getItem('svestonProducts')) || [];
    } catch (error) {
        console.error('Failed to parse products:', error);
        return [];
    }
}

function saveProducts(nextProducts) {
    adminProducts = nextProducts;
    localStorage.setItem('svestonProducts', JSON.stringify(nextProducts));
}

function refreshAdminUI() {
    renderProductsTable();
    renderOrdersTable();
    renderUsersTable();
    renderStats();
}

function renderProductsTable() {
    const tbody = document.getElementById('productsTableBody');
    const countLabel = document.getElementById('productCountLabel');

    if (adminProducts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-3">No products found.</td></tr>';
        countLabel.textContent = '0 items';
        return;
    }

    tbody.innerHTML = adminProducts
        .sort((a, b) => a.id - b.id)
        .map(product => `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>Rs. ${Number(product.price).toLocaleString()}</td>
                <td>${product.stock}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary me-1" onclick="editProduct(${product.id})">Edit</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteProduct(${product.id})">Delete</button>
                </td>
            </tr>
        `)
        .join('');

    countLabel.textContent = `${adminProducts.length} items`;
}

function renderOrdersTable() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const tbody = document.getElementById('ordersTableBody');

    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-3">No orders yet.</td></tr>';
        return;
    }

    tbody.innerHTML = orders
        .slice()
        .reverse()
        .map(order => `
            <tr>
                <td>${order.id}</td>
                <td>${order.customer?.name || '-'}</td>
                <td>${order.customer?.email || '-'}</td>
                <td>${order.items?.length || 0}</td>
                <td>Rs. ${Number(order.total || 0).toLocaleString()}</td>
            </tr>
        `)
        .join('');
}

function renderUsersTable() {
    const users = JSON.parse(localStorage.getItem('svestonUsers')) || [];
    const tbody = document.getElementById('usersTableBody');

    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-3">No users found.</td></tr>';
        return;
    }

    tbody.innerHTML = users
        .map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.phone || '-'}</td>
                <td>${user.isAdmin ? '<span class="badge bg-dark">Admin</span>' : '<span class="badge bg-secondary">Customer</span>'}</td>
            </tr>
        `)
        .join('');
}

function renderStats() {
    const users = JSON.parse(localStorage.getItem('svestonUsers')) || [];
    const orders = JSON.parse(localStorage.getItem('orders')) || [];

    document.getElementById('totalProductsStat').textContent = adminProducts.length;
    document.getElementById('totalUsersStat').textContent = users.length;
    document.getElementById('totalOrdersStat').textContent = orders.length;
}

function handleSaveProduct(event) {
    event.preventDefault();

    const editingId = Number(document.getElementById('productId').value);
    const payload = readProductForm();

    if (editingId) {
        const updated = adminProducts.map(product => {
            if (product.id !== editingId) return product;
            return { ...payload, id: editingId };
        });
        saveProducts(updated);
        showNotification('Product updated successfully.', 'success');
    } else {
        const nextId = adminProducts.length ? Math.max(...adminProducts.map(p => p.id)) + 1 : 1;
        saveProducts([...adminProducts, { ...payload, id: nextId }]);
        showNotification('Product created successfully.', 'success');
    }

    clearProductForm();
    refreshAdminUI();
}

function readProductForm() {
    const price = Number(document.getElementById('productPrice').value);
    const oldPrice = Number(document.getElementById('productOldPrice').value);

    return {
        name: document.getElementById('productName').value.trim(),
        category: document.getElementById('productCategory').value,
        price: price,
        oldPrice: oldPrice,
        image: document.getElementById('productImage').value.trim(),
        description: document.getElementById('productDescription').value.trim(),
        rating: Number(document.getElementById('productRating').value),
        reviews: Number(document.getElementById('productReviews').value),
        stock: Number(document.getElementById('productStock').value),
        badge: buildDiscountBadge(price, oldPrice)
    };
}

function buildDiscountBadge(price, oldPrice) {
    if (!oldPrice || oldPrice <= price) return '';
    const discount = Math.round(((oldPrice - price) / oldPrice) * 100);
    return `${discount}% OFF`;
}

function editProduct(productId) {
    const product = adminProducts.find(item => item.id === productId);
    if (!product) return;

    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productOldPrice').value = product.oldPrice;
    document.getElementById('productImage').value = product.image;
    document.getElementById('productDescription').value = product.description;
    document.getElementById('productRating').value = product.rating;
    document.getElementById('productReviews').value = product.reviews;
    document.getElementById('productStock').value = product.stock;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteProduct(productId) {
    const product = adminProducts.find(item => item.id === productId);
    if (!product) return;

    const isConfirmed = confirm(`Delete "${product.name}"?`);
    if (!isConfirmed) return;

    const nextProducts = adminProducts.filter(item => item.id !== productId);
    saveProducts(nextProducts);
    removeProductFromCartAndWishlist(productId);
    clearProductForm();
    refreshAdminUI();
    showNotification('Product deleted successfully.', 'warning');
}

function removeProductFromCartAndWishlist(productId) {
    const cart = JSON.parse(localStorage.getItem('svestonCart')) || [];
    const wishlist = JSON.parse(localStorage.getItem('svestonWishlist')) || [];

    localStorage.setItem('svestonCart', JSON.stringify(cart.filter(item => item.id !== productId)));
    localStorage.setItem('svestonWishlist', JSON.stringify(wishlist.filter(id => id !== productId)));
}

function clearProductForm() {
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
}

function resetCatalog() {
    const isConfirmed = confirm('Reset products to default catalog?');
    if (!isConfirmed) return;

    const defaults = products.map(product => ({ ...product }));
    saveProducts(defaults);
    clearProductForm();
    refreshAdminUI();
    showNotification('Catalog reset to default products.', 'success');
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

function showNotification(message, type = 'info') {
    const toast = document.getElementById('adminToast');
    const toastMessage = document.getElementById('adminToastMessage');
    const toastHeader = toast.querySelector('.toast-header');
    const icon = toastHeader.querySelector('i');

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
