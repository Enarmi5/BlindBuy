// Gestion CRUD des Catégories

const categoryColumns = ['name', 'description', 'status'];

function renderCategoryRow(category) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${category.name}</td>
        <td>${category.description || '-'}</td>
        <td>
            <span class="badge ${category.status === 'active' ? 'badge-success' : 'badge-danger'}">
                ${category.status === 'active' ? t('status.active') : t('status.inactive')}
            </span>
        </td>
        <td>
            <div class="action-buttons">
                <button class="action-btn view" onclick="viewCategory('${category.id}')" title="${t('crud.view')}">
                    <i class="fas fa-eye"></i>
                </button>
                ${isAdmin() ? `
                <button class="action-btn edit" onclick="editCategory('${category.id}')" title="${t('crud.edit')}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete" onclick="deleteCategory('${category.id}')" title="${t('crud.delete')}">
                    <i class="fas fa-trash"></i>
                </button>
                ` : ''}
            </div>
        </td>
    `;
    return tr;
}

function viewCategory(id) {
    window.location.href = `category-details.html?id=${id}`;
}

function editCategory(id) {
    window.location.href = `category-form.html?id=${id}`;
}

function deleteCategory(id) {
    deleteItem('categories', id, function() {
        renderTable('categories', categoryColumns, renderCategoryRow);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initCRUD('categories', categoryColumns, renderCategoryRow);
});

window.goToPage = function(page, totalPages) {
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderTable('categories', categoryColumns, renderCategoryRow);
    }
};

// exportTableToCSV est déjà définie globalement dans common.js

