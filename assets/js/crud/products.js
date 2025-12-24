// Gestion CRUD des Produits

const productColumns = ['name', 'price', 'category', 'stock', 'status'];

function renderProductRow(product) {
    const tr = document.createElement('tr');
    const categories = getAllData('categories');
    const category = categories.find(c => c.id === product.category);
    
    tr.innerHTML = `
        <td>${product.name}</td>
        <td>${formatPrice(product.price)}</td>
        <td>${category ? category.name : '-'}</td>
        <td>${product.stock}</td>
        <td>
            <span class="badge ${product.status === 'active' ? 'badge-success' : 'badge-danger'}">
                ${product.status === 'active' ? t('status.active') : t('status.inactive')}
            </span>
        </td>
        <td>
            <div class="action-buttons">
                <button class="action-btn view" onclick="viewProduct('${product.id}')" title="${t('crud.view')}">
                    <i class="fas fa-eye"></i>
                </button>
                ${isAdmin() ? `
                <button class="action-btn edit" onclick="editProduct('${product.id}')" title="${t('crud.edit')}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete" onclick="deleteProduct('${product.id}')" title="${t('crud.delete')}">
                    <i class="fas fa-trash"></i>
                </button>
                ` : ''}
            </div>
        </td>
    `;
    return tr;
}

function viewProduct(id) {
    window.location.href = `product-details.html?id=${id}`;
}

function editProduct(id) {
    window.location.href = `product-form.html?id=${id}`;
}

function deleteProduct(id) {
    deleteItem('products', id, function() {
        renderTable('products', productColumns, renderProductRow);
    });
}

// Initialiser la page
document.addEventListener('DOMContentLoaded', function() {
    // Remplir le filtre de catégories
    const categories = getAllData('categories');
    const categoryFilter = document.getElementById('categoryFilter');
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.id;
        option.textContent = cat.name;
        categoryFilter.appendChild(option);
    });
    
    // Gérer les filtres
    document.getElementById('statusFilter').addEventListener('change', function() {
        currentFilters.status = this.value;
        currentPage = 1;
        renderTable('products', productColumns, renderProductRow);
    });
    
    document.getElementById('categoryFilter').addEventListener('change', function() {
        currentFilters.category = this.value;
        currentPage = 1;
        renderTable('products', productColumns, renderProductRow);
    });
    
    // Initialiser le CRUD
    initCRUD('products', productColumns, renderProductRow);
});

// Fonction globale pour goToPage
window.goToPage = function(page, totalPages) {
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderTable('products', productColumns, renderProductRow);
    }
};

// exportTableToCSV est déjà définie globalement dans common.js

