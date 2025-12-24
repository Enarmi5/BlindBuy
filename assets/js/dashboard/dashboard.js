// Orchestration du Dashboard

document.addEventListener('DOMContentLoaded', function() {
    // Le dashboard est accessible sans authentification
    // L'authentification est optionnelle
    
    // Initialiser le sidebar toggle
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');
    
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
    
    // Initialiser les filtres
    initFilters();
    
    // Charger les données initiales
    loadDashboardData();
    
    // Gérer le bouton refresh
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            loadDashboardData();
            showNotification(t('dashboard.refresh') + ' - ' + t('crud.saveSuccess'), 'success');
        });
    }
});

function initFilters() {
    const periodFilter = document.getElementById('periodFilter');
    const categoryFilter = document.getElementById('categoryFilter');
    
    // Remplir le filtre de catégories
    const categories = getAllData('categories');
    categoryFilter.innerHTML = `<option value="all">Categories</option>`;
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.id;
        option.textContent = cat.name;
        categoryFilter.appendChild(option);
    });
    
    // Gérer les changements de filtres
    periodFilter.addEventListener('change', function() {
        loadDashboardData(this.value, categoryFilter.value);
    });
    
    categoryFilter.addEventListener('change', function() {
        loadDashboardData(periodFilter.value, this.value);
    });
}

function loadDashboardData(period = 'all', category = 'all') {
    updateKPI(period, category);
    initCharts(period, category);
}

