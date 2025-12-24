// Génération des graphiques avec Chart.js

let chartInstances = {};

function initCharts(period = 'all', category = 'all') {
    // Détruire les graphiques existants
    Object.values(chartInstances).forEach(chart => {
        if (chart) chart.destroy();
    });
    chartInstances = {};
    
    // Créer les graphiques
    createPieChart(period, category);
    createDonutChart(period, category);
    createBarChart(period, category);
    createLineChart(period, category);
    createAreaChart(period, category);
}

function createPieChart(period, category) {
    const categories = getAllData('categories');
    const products = getAllData('products');
    
    const categoryCounts = {};
    categories.forEach(cat => {
        const count = products.filter(p => p.category === cat.id && p.status === 'active').length;
        if (count > 0) {
            categoryCounts[cat.name] = count;
        }
    });
    
    const ctx = document.getElementById('pieChart');
    if (!ctx) return;
    
    chartInstances.pie = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: Object.keys(categoryCounts),
            datasets: [{
                data: Object.values(categoryCounts),
                backgroundColor: [
                    '#667eea',
                    '#f093fb',
                    '#4facfe',
                    '#43e97b',
                    '#fa709a',
                    '#30cfd0'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function createDonutChart(period, category) {
    const orders = getAllData('orders');
    
    // Filtrer par période
    let filteredOrders = orders;
    if (period !== 'all') {
        const now = new Date();
        filteredOrders = orders.filter(order => {
            const orderDate = new Date(order.date);
            switch (period) {
                case 'today':
                    return orderDate.toDateString() === now.toDateString();
                case 'week':
                    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                    return orderDate >= weekAgo;
                case 'month':
                    return orderDate.getMonth() === now.getMonth() && 
                           orderDate.getFullYear() === now.getFullYear();
                case 'year':
                    return orderDate.getFullYear() === now.getFullYear();
                default:
                    return true;
            }
        });
    }
    
    const statusCounts = {
        'pending': 0,
        'processing': 0,
        'completed': 0,
        'cancelled': 0
    };
    
    filteredOrders.forEach(order => {
        statusCounts[order.status] = (statusCounts[order.status] || 0) + 1;
    });
    
    const ctx = document.getElementById('donutChart');
    if (!ctx) return;
    
    chartInstances.donut = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [
                t('status.pending'),
                t('status.processing'),
                t('status.completed'),
                t('status.cancelled')
            ],
            datasets: [{
                data: [
                    statusCounts.pending,
                    statusCounts.processing,
                    statusCounts.completed,
                    statusCounts.cancelled
                ],
                backgroundColor: [
                    '#f39c12',
                    '#3498db',
                    '#27ae60',
                    '#e74c3c'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function createBarChart(period, category) {
    const orders = getAllData('orders');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlySales = new Array(12).fill(0);
    
    orders.forEach(order => {
        const date = new Date(order.date);
        const month = date.getMonth();
        monthlySales[month] += order.total;
    });
    
    const ctx = document.getElementById('barChart');
    if (!ctx) return;
    
    chartInstances.bar = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: [{
                label: t('chart.monthlySales'),
                data: monthlySales,
                backgroundColor: '#667eea'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function createLineChart(period, category) {
    const orders = getAllData('orders');
    const last12Months = [];
    const now = new Date();
    
    for (let i = 11; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        last12Months.push({
            label: date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' }),
            count: 0
        });
    }
    
    orders.forEach(order => {
        const orderDate = new Date(order.date);
        const monthIndex = last12Months.findIndex(m => {
            const mDate = new Date(m.label);
            return mDate.getMonth() === orderDate.getMonth() && 
                   mDate.getFullYear() === orderDate.getFullYear();
        });
        if (monthIndex !== -1) {
            last12Months[monthIndex].count++;
        }
    });
    
    const ctx = document.getElementById('lineChart');
    if (!ctx) return;
    
    chartInstances.line = new Chart(ctx, {
        type: 'line',
        data: {
            labels: last12Months.map(m => m.label),
            datasets: [{
                label: t('chart.ordersEvolution'),
                data: last12Months.map(m => m.count),
                borderColor: '#4facfe',
                backgroundColor: 'rgba(79, 172, 254, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function createAreaChart(period, category) {
    const orders = getAllData('orders');
    const last12Months = [];
    const now = new Date();
    
    for (let i = 11; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        last12Months.push({
            label: date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' }),
            revenue: 0
        });
    }
    
    orders.forEach(order => {
        const orderDate = new Date(order.date);
        const monthIndex = last12Months.findIndex(m => {
            const mDate = new Date(m.label);
            return mDate.getMonth() === orderDate.getMonth() && 
                   mDate.getFullYear() === orderDate.getFullYear();
        });
        if (monthIndex !== -1) {
            last12Months[monthIndex].revenue += order.total;
        }
    });
    
    const ctx = document.getElementById('areaChart');
    if (!ctx) return;
    
    chartInstances.area = new Chart(ctx, {
        type: 'line',
        data: {
            labels: last12Months.map(m => m.label),
            datasets: [{
                label: t('chart.revenueEvolution'),
                data: last12Months.map(m => m.revenue),
                borderColor: '#43e97b',
                backgroundColor: 'rgba(67, 233, 123, 0.3)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

