// Calcul et affichage des KPI

function calculateKPI(period = 'all', category = 'all') {
    const orders = getAllData('orders');
    const customers = getAllData('customers');
    const products = getAllData('products');
    const reviews = getAllData('reviews');
    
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
    
    // Filtrer par catégorie si nécessaire
    if (category !== 'all') {
        const categoryProducts = products.filter(p => p.category === category);
        const categoryProductIds = categoryProducts.map(p => p.id);
        filteredOrders = filteredOrders.filter(order => 
            order.products.some(p => categoryProductIds.includes(p.productId))
        );
    }
    
    // Calculer les KPI
    const totalSales = filteredOrders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = filteredOrders.length;
    const totalCustomers = customers.length;
    const totalProducts = products.reduce((sum, p) => sum + (p.status === 'active' ? p.stock : 0), 0);
    
    // Revenus du mois
    const now = new Date();
    const monthlyOrders = orders.filter(order => {
        const orderDate = new Date(order.date);
        return orderDate.getMonth() === now.getMonth() && 
               orderDate.getFullYear() === now.getFullYear();
    });
    const monthlyRevenue = monthlyOrders.reduce((sum, order) => sum + order.total, 0);
    
    // Note moyenne
    const approvedReviews = reviews.filter(r => r.status === 'approved');
    const avgRating = approvedReviews.length > 0
        ? (approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length).toFixed(1)
        : 0;
    
    // Calculer les variations (simplifié)
    const previousPeriodOrders = getPreviousPeriodOrders(period);
    const salesChange = calculateChange(totalSales, previousPeriodOrders.total);
    const ordersChange = calculateChange(totalOrders, previousPeriodOrders.count);
    
    return {
        totalSales,
        totalOrders,
        totalCustomers,
        totalProducts,
        monthlyRevenue,
        avgRating,
        salesChange,
        ordersChange,
        reviewsCount: approvedReviews.length
    };
}

function getPreviousPeriodOrders(period) {
    const orders = getAllData('orders');
    const now = new Date();
    let filtered = [];
    
    switch (period) {
        case 'today':
            const yesterday = new Date(now);
            yesterday.setDate(yesterday.getDate() - 1);
            filtered = orders.filter(o => new Date(o.date).toDateString() === yesterday.toDateString());
            break;
        case 'week':
            const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
            const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            filtered = orders.filter(o => {
                const d = new Date(o.date);
                return d >= twoWeeksAgo && d < weekAgo;
            });
            break;
        case 'month':
            const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
            const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
            filtered = orders.filter(o => {
                const d = new Date(o.date);
                return d >= lastMonth && d < thisMonth;
            });
            break;
        case 'year':
            const lastYear = new Date(now.getFullYear() - 1, 0, 1);
            const thisYear = new Date(now.getFullYear(), 0, 1);
            filtered = orders.filter(o => {
                const d = new Date(o.date);
                return d >= lastYear && d < thisYear;
            });
            break;
    }
    
    return {
        total: filtered.reduce((sum, o) => sum + o.total, 0),
        count: filtered.length
    };
}

function calculateChange(current, previous) {
    if (previous === 0) return current > 0 ? 100 : 0;
    return Math.round(((current - previous) / previous) * 100);
}

function updateKPI(period = 'all', category = 'all') {
    const kpi = calculateKPI(period, category);
    
    document.getElementById('kpiTotalSales').textContent = formatPrice(kpi.totalSales);
    document.getElementById('kpiTotalOrders').textContent = kpi.totalOrders;
    document.getElementById('kpiTotalCustomers').textContent = kpi.totalCustomers;
    document.getElementById('kpiTotalProducts').textContent = kpi.totalProducts;
    document.getElementById('kpiMonthlyRevenue').textContent = formatPrice(kpi.monthlyRevenue);
    document.getElementById('kpiAvgRating').textContent = kpi.avgRating;
    
    // Mettre à jour les changements
    const salesChangeEl = document.getElementById('kpiSalesChange');
    salesChangeEl.textContent = `${kpi.salesChange >= 0 ? '+' : ''}${kpi.salesChange}%`;
    salesChangeEl.className = `kpi-change ${kpi.salesChange >= 0 ? 'positive' : 'negative'}`;
    
    const ordersChangeEl = document.getElementById('kpiOrdersChange');
    ordersChangeEl.textContent = `${kpi.ordersChange >= 0 ? '+' : ''}${kpi.ordersChange}%`;
    ordersChangeEl.className = `kpi-change ${kpi.ordersChange >= 0 ? 'positive' : 'negative'}`;
    
    document.getElementById('kpiCustomersChange').textContent = `+${kpi.totalCustomers}`;
    document.getElementById('kpiProductsChange').textContent = `${kpi.totalProducts} produits`;
    document.getElementById('kpiRevenueChange').textContent = `+${Math.round((kpi.monthlyRevenue / kpi.totalSales) * 100)}%`;
    document.getElementById('kpiRatingChange').textContent = `${kpi.reviewsCount} avis`;
}

