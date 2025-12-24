// Gestion CRUD des Commandes

const orderColumns = ['orderNumber', 'date', 'customerName', 'total', 'status'];

function renderOrderRow(order) {
    const tr = document.createElement('tr');
    
    const statusLabels = {
        'pending': { text: t('status.pending'), class: 'badge-warning' },
        'processing': { text: t('status.processing'), class: 'badge-info' },
        'completed': { text: t('status.completed'), class: 'badge-success' },
        'cancelled': { text: t('status.cancelled'), class: 'badge-danger' }
    };
    
    const status = statusLabels[order.status] || { text: order.status, class: 'badge-info' };
    
    tr.innerHTML = `
        <td>${order.orderNumber}</td>
        <td>${formatDate(order.date)}</td>
        <td>${order.customerName}</td>
        <td>${formatPrice(order.total)}</td>
        <td><span class="badge ${status.class}">${status.text}</span></td>
        <td>
            <div class="action-buttons">
                <button class="action-btn view" onclick="viewOrder('${order.id}')" title="${t('crud.view')}">
                    <i class="fas fa-eye"></i>
                </button>
                ${isAdmin() ? `
                <button class="action-btn delete" onclick="deleteOrder('${order.id}')" title="${t('crud.delete')}">
                    <i class="fas fa-trash"></i>
                </button>
                ` : ''}
            </div>
        </td>
    `;
    return tr;
}

function viewOrder(id) {
    window.location.href = `order-details.html?id=${id}`;
}

function deleteOrder(id) {
    deleteItem('orders', id, function() {
        renderTable('orders', orderColumns, renderOrderRow);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('statusFilter').addEventListener('change', function() {
        currentFilters.status = this.value;
        currentPage = 1;
        renderTable('orders', orderColumns, renderOrderRow);
    });
    
    initCRUD('orders', orderColumns, renderOrderRow);
});

window.goToPage = function(page, totalPages) {
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderTable('orders', orderColumns, renderOrderRow);
    }
};

// exportTableToCSV est déjà définie globalement dans common.js

