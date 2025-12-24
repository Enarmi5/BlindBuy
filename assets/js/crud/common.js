// Fonctions communes pour les pages CRUD

let currentPage = 1;
let itemsPerPage = CONFIG.defaultPagination;
let currentSort = { column: null, direction: 'asc' };
let currentFilters = {};
let searchTerm = '';

// Initialiser la page CRUD
function initCRUD(entity, columns, renderRow) {
    // Vérifier l'authentification
    if (!isAuthenticated()) {
        redirectToLogin();
        return;
    }
    
    // Masquer le bouton "Créer" si l'utilisateur n'est pas admin
    const createButton = document.querySelector('.crud-actions .btn-primary');
    if (createButton && !isAdmin()) {
        createButton.style.display = 'none';
    }
    
    // Initialiser le sidebar toggle
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            if (window.innerWidth > 990) {
                // Sur desktop : toggle 'hidden'
                sidebar.classList.toggle('hidden');
            } else {
                // Sur mobile : toggle 'show'
                sidebar.classList.toggle('show');
            }
        });
    }
    
    // Gérer la recherche
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        // Réinitialiser searchTerm
        searchTerm = '';
        
        const handleSearch = debounce(function(e) {
            const input = e.target || searchInput;
            const value = input.value.trim().toLowerCase();
            searchTerm = value;
            currentPage = 1;
            renderTable(entity, columns, renderRow);
        }, 300);
        
        searchInput.addEventListener('input', handleSearch);
        
        // Gérer aussi le cas où on efface la recherche
        searchInput.addEventListener('keyup', function(e) {
            if (e.target.value.trim() === '') {
                searchTerm = '';
                currentPage = 1;
                renderTable(entity, columns, renderRow);
            }
        });
    }
    
    // Gérer la pagination
    const paginationSelect = document.getElementById('paginationSelect');
    if (paginationSelect) {
        paginationSelect.value = itemsPerPage;
        paginationSelect.addEventListener('change', function() {
            itemsPerPage = parseInt(this.value);
            currentPage = 1;
            renderTable(entity, columns, renderRow);
        });
    }
    
    // Gérer le tri
    document.querySelectorAll('.table th[data-sort]').forEach(th => {
        th.addEventListener('click', function() {
            const column = this.getAttribute('data-sort');
            if (currentSort.column === column) {
                currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
            } else {
                currentSort.column = column;
                currentSort.direction = 'asc';
            }
            renderTable(entity, columns, renderRow);
        });
    });
    
    // Rendre le tableau initial
    renderTable(entity, columns, renderRow);
}

// Rendre le tableau
function renderTable(entity, columns, renderRow) {
    let data = getAllData(entity);
    
    // Appliquer la recherche
    if (searchTerm && searchTerm.trim() !== '') {
        const searchLower = searchTerm.toLowerCase().trim();
        data = data.filter(item => {
            return Object.values(item).some(value => {
                if (value === null || value === undefined) return false;
                return String(value).toLowerCase().includes(searchLower);
            });
        });
    }
    
    // Appliquer les filtres
    Object.keys(currentFilters).forEach(key => {
        if (currentFilters[key]) {
            data = data.filter(item => {
                const value = item[key];
                return String(value).toLowerCase().includes(String(currentFilters[key]).toLowerCase());
            });
        }
    });
    
    // Appliquer le tri
    if (currentSort.column) {
        data.sort((a, b) => {
            const aVal = a[currentSort.column];
            const bVal = b[currentSort.column];
            
            if (typeof aVal === 'number' && typeof bVal === 'number') {
                return currentSort.direction === 'asc' ? aVal - bVal : bVal - aVal;
            }
            
            const aStr = String(aVal || '').toLowerCase();
            const bStr = String(bVal || '').toLowerCase();
            
            if (currentSort.direction === 'asc') {
                return aStr.localeCompare(bStr);
            } else {
                return bStr.localeCompare(aStr);
            }
        });
    }
    
    // Pagination
    const totalItems = data.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = data.slice(startIndex, endIndex);
    
    // Rendre le tableau
    const tbody = document.querySelector('.table tbody');
    if (tbody) {
        tbody.innerHTML = '';
        
        if (paginatedData.length === 0) {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td colspan="${columns.length + 1}" style="text-align: center; padding: 40px;">${t('crud.noData')}</td>`;
            tbody.appendChild(tr);
        } else {
            paginatedData.forEach(item => {
                const tr = renderRow(item);
                tbody.appendChild(tr);
            });
        }
    }
    
    // Rendre la pagination
    renderPagination(totalItems, totalPages);
    
    // Mettre à jour l'indicateur de tri
    document.querySelectorAll('.table th[data-sort]').forEach(th => {
        const icon = th.querySelector('i');
        if (th.getAttribute('data-sort') === currentSort.column) {
            icon.className = currentSort.direction === 'asc' ? 'fas fa-sort-up' : 'fas fa-sort-down';
            icon.style.display = 'inline';
        } else {
            icon.style.display = 'none';
        }
    });
}

// Rendre la pagination
function renderPagination(totalItems, totalPages) {
    const paginationInfo = document.getElementById('paginationInfo');
    const paginationControls = document.getElementById('paginationControls');
    
    if (paginationInfo) {
        // Masquer le message de pagination
        paginationInfo.innerHTML = '';
    }
    
    if (paginationControls) {
        paginationControls.innerHTML = `
            <button class="pagination-btn" onclick="goToPage(${currentPage - 1}, ${totalPages})" ${currentPage === 1 ? 'disabled' : ''}>
                <i class="fas fa-chevron-left"></i>
            </button>
            <span>${currentPage} / ${totalPages}</span>
            <button class="pagination-btn" onclick="goToPage(${currentPage + 1}, ${totalPages})" ${currentPage === totalPages ? 'disabled' : ''}>
                <i class="fas fa-chevron-right"></i>
            </button>
        `;
    }
}

// Aller à une page (sera surchargée par chaque page CRUD)
window.goToPage = function(page, totalPages) {
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        // Cette fonction sera surchargée dans chaque fichier CRUD spécifique
        console.log('goToPage appelé, doit être surchargé dans le fichier CRUD spécifique');
    }
}

// Exporter en CSV (fonction globale)
window.exportTableToCSV = function exportTableToCSV(entity, filename) {
    let data = getAllData(entity);
    
    // Appliquer les mêmes filtres que le tableau
    if (searchTerm) {
        data = data.filter(item => {
            return Object.values(item).some(value => 
                String(value).toLowerCase().includes(searchTerm)
            );
        });
    }
    
    Object.keys(currentFilters).forEach(key => {
        if (currentFilters[key]) {
            data = data.filter(item => {
                const value = item[key];
                return String(value).toLowerCase().includes(String(currentFilters[key]).toLowerCase());
            });
        }
    });
    
    if (data.length === 0) {
        showNotification(t('crud.noData'), 'error');
        return;
    }
    
    exportToCSV(data, filename);
}

// Supprimer un élément
function deleteItem(entity, id, callback) {
    if (confirm(t('crud.deleteConfirm'))) {
        deleteData(entity, id);
        showNotification(t('crud.deleteSuccess'), 'success');
        if (callback) callback();
    }
}

