// Gestion CRUD des Clients

const customerColumns = ['firstName', 'lastName', 'email', 'phone', 'registrationDate'];

function renderCustomerRow(customer) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${customer.firstName}</td>
        <td>${customer.lastName}</td>
        <td>${customer.email}</td>
        <td>${customer.phone}</td>
        <td>${formatDate(customer.registrationDate)}</td>
        <td>
            <div class="action-buttons">
                <button class="action-btn view" onclick="viewCustomer('${customer.id}')" title="${t('crud.view')}">
                    <i class="fas fa-eye"></i>
                </button>
                ${isAdmin() ? `
                <button class="action-btn edit" onclick="editCustomer('${customer.id}')" title="${t('crud.edit')}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete" onclick="deleteCustomer('${customer.id}')" title="${t('crud.delete')}">
                    <i class="fas fa-trash"></i>
                </button>
                ` : ''}
            </div>
        </td>
    `;
    return tr;
}

function viewCustomer(id) {
    window.location.href = `customer-details.html?id=${id}`;
}

function editCustomer(id) {
    window.location.href = `customer-form.html?id=${id}`;
}

function deleteCustomer(id) {
    deleteItem('customers', id, function() {
        renderTable('customers', customerColumns, renderCustomerRow);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initCRUD('customers', customerColumns, renderCustomerRow);
});

window.goToPage = function(page, totalPages) {
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderTable('customers', customerColumns, renderCustomerRow);
    }
};

// exportTableToCSV est déjà définie globalement dans common.js

