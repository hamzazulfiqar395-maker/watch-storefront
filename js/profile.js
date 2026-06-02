// ===== PROFILE PAGE SCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    checkUserLogin();
    loadProfileData();
    setupEventListeners();
});

function checkUserLogin() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        alert('Please login first!');
        window.location.href = 'login.html';
    }
}

function loadProfileData() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (currentUser) {
        // Update header
        document.getElementById('profileName').textContent = currentUser.name;
        document.getElementById('profileEmail').textContent = currentUser.email;
        
        // Update profile info
        document.getElementById('infoName').textContent = currentUser.name;
        document.getElementById('infoEmail').textContent = currentUser.email;
        document.getElementById('infoPhone').textContent = currentUser.phone || 'Not provided';
        
        // Format date
        const loginDate = new Date(currentUser.loginTime);
        const memberSince = loginDate.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        document.getElementById('infoMemberSince').textContent = memberSince;
        
        // Load orders
        loadOrders();
    }
}

function setupEventListeners() {
    // Section navigation
    document.querySelectorAll('.list-group-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            document.querySelectorAll('.list-group-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            // Hide all sections
            document.querySelectorAll('.section-content').forEach(section => {
                section.style.display = 'none';
            });
            
            // Show selected section
            const section = this.getAttribute('data-section');
            const sectionId = section + 'Section';
            const sectionElement = document.getElementById(sectionId);
            if (sectionElement) {
                sectionElement.style.display = 'block';
            }
        });
    });
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Change password form
    const changePasswordForm = document.getElementById('changePasswordForm');
    if (changePasswordForm) {
        changePasswordForm.addEventListener('submit', handleChangePassword);
    }
    
    // Edit profile button
    const editProfileBtn = document.getElementById('editProfileBtn');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', function() {
            showNotification('Edit profile feature coming soon!', 'info');
        });
    }
}

function loadOrders() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const allOrders = JSON.parse(localStorage.getItem('orders')) || [];
    
    // Filter orders for current user
    const userOrders = allOrders.filter(order => order.customer.email === currentUser.email);
    const ordersContainer = document.getElementById('ordersContainer');
    
    if (!ordersContainer) return;
    
    if (userOrders.length === 0) {
        ordersContainer.innerHTML = '<p class="text-muted text-center py-4">No orders yet</p>';
        return;
    }
    
    let html = '';
    userOrders.forEach(order => {
        const orderDate = new Date(order.date);
        const formattedDate = orderDate.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
        
        html += `
            <div class="card border-0 shadow-sm mb-3">
                <div class="card-header bg-light border-0">
                    <div class="row align-items-center">
                        <div class="col-md-3">
                            <small class="text-muted">Order ID</small>
                            <p class="mb-0 fw-bold">${order.id}</p>
                        </div>
                        <div class="col-md-3">
                            <small class="text-muted">Date</small>
                            <p class="mb-0 fw-bold">${formattedDate}</p>
                        </div>
                        <div class="col-md-3">
                            <small class="text-muted">Total</small>
                            <p class="mb-0 fw-bold">Rs. ${order.total.toLocaleString()}</p>
                        </div>
                        <div class="col-md-3">
                            <small class="text-muted">Status</small>
                            <p class="mb-0"><span class="badge bg-success">Processing</span></p>
                        </div>
                    </div>
                </div>
                <div class="card-body">
                    <h6 class="fw-bold mb-3">Order Items</h6>
                    <div class="table-responsive">
                        <table class="table table-sm">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Qty</th>
                                    <th>Price</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${order.items.map(item => `
                                    <tr>
                                        <td>${item.name}</td>
                                        <td>${item.quantity}</td>
                                        <td>Rs. ${item.price.toLocaleString()}</td>
                                        <td>Rs. ${(item.price * item.quantity).toLocaleString()}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                    
                    <div class="row mt-3">
                        <div class="col-md-6">
                            <h6 class="fw-bold">Shipping Address</h6>
                            <small class="text-muted">
                                ${order.customer.address}<br>
                                ${order.customer.city}, ${order.customer.country}<br>
                                ${order.customer.phone}
                            </small>
                        </div>
                        <div class="col-md-6">
                            <h6 class="fw-bold">Shipping Method</h6>
                            <small class="text-muted">
                                ${order.shipping === 'cod' ? 'Cash on Delivery' : 'Pay in Advance'}<br>
                                ${order.payment === 'jazzcash' ? 'JazzCash' : order.payment === 'easypaisa' ? 'Easypaisa' : 'Bank Transfer'}
                            </small>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    ordersContainer.innerHTML = html;
}

function handleChangePassword(e) {
    e.preventDefault();
    
    const oldPassword = document.getElementById('oldPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;
    
    if (!oldPassword || !newPassword || !confirmNewPassword) {
        showNotification('Please fill in all password fields', 'danger');
        return;
    }
    
    if (newPassword.length < 6) {
        showNotification('New password must be at least 6 characters', 'danger');
        return;
    }
    
    if (newPassword !== confirmNewPassword) {
        showNotification('Passwords do not match', 'danger');
        return;
    }
    
    // Get current user
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const users = JSON.parse(localStorage.getItem('svestonUsers'));
    
    // Find user in database
    const userIndex = users.findIndex(u => u.email === currentUser.email);
    
    if (userIndex === -1) {
        showNotification('User not found', 'danger');
        return;
    }
    
    // Verify old password
    if (users[userIndex].password !== oldPassword) {
        showNotification('Current password is incorrect', 'danger');
        return;
    }
    
    // Update password
    users[userIndex].password = newPassword;
    localStorage.setItem('svestonUsers', JSON.stringify(users));
    
    // Clear form
    document.getElementById('changePasswordForm').reset();
    
    showNotification('✓ Password updated successfully!', 'success');
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    showNotification('✓ Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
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
