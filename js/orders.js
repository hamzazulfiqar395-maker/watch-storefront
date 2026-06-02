// ===== ORDERS PAGE SCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    checkUserLogin();
    displayOrders();
});

function checkUserLogin() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        alert('Please login first!');
        window.location.href = 'html/login.html';
    }
}

function displayOrders() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const allOrders = JSON.parse(localStorage.getItem('orders')) || [];
    
    // Filter orders for current user
    const userOrders = allOrders.filter(order => order.customer.email === currentUser.email);
    const ordersContainer = document.getElementById('ordersContainer');
    const emptyOrders = document.getElementById('emptyOrders');
    
    if (userOrders.length === 0) {
        emptyOrders.style.display = 'block';
        ordersContainer.innerHTML = '';
        return;
    }
    
    emptyOrders.style.display = 'none';
    
    let html = '';
    userOrders.forEach((order, index) => {
        const orderDate = new Date(order.date);
        const formattedDate = orderDate.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
        
        html += `
            <div class="card border-0 shadow-sm mb-4">
                <div class="card-header bg-light border-0">
                    <div class="row align-items-center">
                        <div class="col-md-2">
                            <small class="text-muted">Order ID</small>
                            <p class="mb-0 fw-bold">${order.id}</p>
                        </div>
                        <div class="col-md-2">
                            <small class="text-muted">Date</small>
                            <p class="mb-0 fw-bold">${formattedDate}</p>
                        </div>
                        <div class="col-md-2">
                            <small class="text-muted">Items</small>
                            <p class="mb-0 fw-bold">${order.items.length}</p>
                        </div>
                        <div class="col-md-2">
                            <small class="text-muted">Total</small>
                            <p class="mb-0 fw-bold">Rs. ${order.total.toLocaleString()}</p>
                        </div>
                        <div class="col-md-2">
                            <small class="text-muted">Shipping</small>
                            <p class="mb-0 fw-bold">${order.shipping === 'cod' ? 'COD' : 'Advance'}</p>
                        </div>
                        <div class="col-md-2">
                            <span class="badge bg-success">Processing</span>
                        </div>
                    </div>
                </div>
                <div class="card-body">
                    <!-- Order Items -->
                    <h6 class="fw-bold mb-3"><i class="fas fa-box-open"></i> Order Items</h6>
                    <div class="table-responsive mb-4">
                        <table class="table table-sm">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Quantity</th>
                                    <th>Unit Price</th>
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
                                <tr class="fw-bold">
                                    <td colspan="3" class="text-end">Order Total:</td>
                                    <td>Rs. ${order.total.toLocaleString()}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    
                    <!-- Order Details -->
                    <div class="row">
                        <div class="col-md-6">
                            <h6 class="fw-bold mb-3"><i class="fas fa-truck"></i> Shipping Details</h6>
                            <div class="bg-light p-3 rounded">
                                <small>
                                    <strong>${order.customer.name}</strong><br>
                                    ${order.customer.address}<br>
                                    ${order.customer.city}<br>
                                    ${order.customer.country}<br>
                                    <strong>Phone:</strong> ${order.customer.phone}
                                </small>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <h6 class="fw-bold mb-3"><i class="fas fa-credit-card"></i> Payment Details</h6>
                            <div class="bg-light p-3 rounded">
                                <small>
                                    <strong>Shipping Method:</strong> ${order.shipping === 'cod' ? 'Cash on Delivery' : 'Pay in Advance'}<br>
                                    <strong>Payment Method:</strong> ${formatPaymentMethod(order.payment)}<br>
                                    <strong>Email:</strong> ${order.customer.email}
                                </small>
                            </div>
                        </div>
                    </div>
                    
                    ${order.notes ? `
                        <div class="mt-3">
                            <h6 class="fw-bold">Special Instructions</h6>
                            <p class="text-muted mb-0">${order.notes}</p>
                        </div>
                    ` : ''}
                </div>
                <div class="card-footer bg-light border-0">
                    <div class="d-flex gap-2">
                        <button class="btn btn-sm btn-outline-primary" onclick="printOrder('${order.id}')">
                            <i class="fas fa-print"></i> Print Invoice
                        </button>
                        <button class="btn btn-sm btn-outline-secondary">
                            <i class="fas fa-redo"></i> Track Order
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    ordersContainer.innerHTML = html;
}

function formatPaymentMethod(method) {
    const methods = {
        'jazzcash': 'JazzCash',
        'easypaisa': 'Easypaisa',
        'bank': 'Bank Transfer'
    };
    return methods[method] || method;
}

function printOrder(orderId) {
    const allOrders = JSON.parse(localStorage.getItem('orders')) || [];
    const order = allOrders.find(o => o.id === orderId);
    
    if (!order) {
        alert('Order not found');
        return;
    }
    
    // Create print content
    let printContent = `
        <html>
            <head>
                <title>Invoice - ${order.id}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    .header { border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
                    .header h2 { margin: 0; color: #d4af37; }
                    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
                    th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
                    th { background: #f5f5f5; font-weight: bold; }
                    .total-row { font-weight: bold; }
                    .section { margin-bottom: 20px; }
                    .section h4 { margin: 10px 0; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h2>SVESTON WATCHES - INVOICE</h2>
                    <p>Order ID: ${order.id}</p>
                </div>
                
                <div class="section">
                    <h4>Billing Information</h4>
                    <p>
                        <strong>${order.customer.name}</strong><br>
                        ${order.customer.email}<br>
                        ${order.customer.phone}
                    </p>
                </div>
                
                <div class="section">
                    <h4>Shipping Address</h4>
                    <p>
                        ${order.customer.address}<br>
                        ${order.customer.city}, ${order.customer.country}
                    </p>
                </div>
                
                <table>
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
                        <tr class="total-row">
                            <td colspan="3">TOTAL</td>
                            <td>Rs. ${order.total.toLocaleString()}</td>
                        </tr>
                    </tbody>
                </table>
                
                <div class="section">
                    <p><strong>Shipping Method:</strong> ${order.shipping === 'cod' ? 'Cash on Delivery' : 'Pay in Advance'}</p>
                    <p><strong>Payment Method:</strong> ${formatPaymentMethod(order.payment)}</p>
                </div>
            </body>
        </html>
    `;
    
    // Print
    const printWindow = window.open('', '', 'height=500,width=800');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
        printWindow.print();
        printWindow.close();
    }, 100);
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
