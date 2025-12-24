// Gestion CRUD des Avis

const reviewColumns = ['productName', 'customerName', 'rating', 'date', 'status'];

function renderReviewRow(review) {
    const tr = document.createElement('tr');
    
    const statusLabels = {
        'approved': { text: t('status.approved'), class: 'badge-success' },
        'pending': { text: t('status.pending'), class: 'badge-warning' },
        'rejected': { text: t('status.rejected'), class: 'badge-danger' }
    };
    
    const status = statusLabels[review.status] || { text: review.status, class: 'badge-info' };
    
    // Générer les étoiles
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += `<i class="fas fa-star ${i <= review.rating ? 'text-warning' : ''}" style="color: ${i <= review.rating ? '#f39c12' : '#ddd'}"></i>`;
    }
    
    tr.innerHTML = `
        <td>${review.productName}</td>
        <td>${review.customerName}</td>
        <td>${stars}</td>
        <td>${formatDate(review.date)}</td>
        <td><span class="badge ${status.class}">${status.text}</span></td>
        <td>
            <div class="action-buttons">
                <button class="action-btn view" onclick="viewReview('${review.id}')" title="${t('crud.view')}">
                    <i class="fas fa-eye"></i>
                </button>
                ${isAdmin() ? `
                <button class="action-btn delete" onclick="deleteReview('${review.id}')" title="${t('crud.delete')}">
                    <i class="fas fa-trash"></i>
                </button>
                ` : ''}
            </div>
        </td>
    `;
    return tr;
}

function viewReview(id) {
    window.location.href = `review-details.html?id=${id}`;
}

function deleteReview(id) {
    deleteItem('reviews', id, function() {
        renderTable('reviews', reviewColumns, renderReviewRow);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('statusFilter').addEventListener('change', function() {
        currentFilters.status = this.value;
        currentPage = 1;
        renderTable('reviews', reviewColumns, renderReviewRow);
    });
    
    initCRUD('reviews', reviewColumns, renderReviewRow);
});

window.goToPage = function(page, totalPages) {
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderTable('reviews', reviewColumns, renderReviewRow);
    }
};

// exportTableToCSV est déjà définie globalement dans common.js

