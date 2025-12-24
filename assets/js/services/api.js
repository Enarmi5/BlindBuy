// Service de gestion des données (localStorage)

// Initialiser les données si elles n'existent pas
function initData() {
    // Initialiser dans l'ordre : catégories et produits d'abord, puis clients, puis commandes et avis
    if (!localStorage.getItem(CONFIG.storageKeys.categories)) {
        localStorage.setItem(CONFIG.storageKeys.categories, JSON.stringify(getDefaultCategories()));
    }
    if (!localStorage.getItem(CONFIG.storageKeys.products)) {
        localStorage.setItem(CONFIG.storageKeys.products, JSON.stringify(getDefaultProducts()));
    }
    if (!localStorage.getItem(CONFIG.storageKeys.customers)) {
        localStorage.setItem(CONFIG.storageKeys.customers, JSON.stringify(getDefaultCustomers()));
    }
    if (!localStorage.getItem(CONFIG.storageKeys.orders)) {
        localStorage.setItem(CONFIG.storageKeys.orders, JSON.stringify(getDefaultOrders()));
    }
    if (!localStorage.getItem(CONFIG.storageKeys.reviews)) {
        localStorage.setItem(CONFIG.storageKeys.reviews, JSON.stringify(getDefaultReviews()));
    }
}

// Obtenir toutes les données d'une entité
function getAllData(entity) {
    initData();
    const key = CONFIG.storageKeys[entity];
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

// Obtenir un élément par ID
function getDataById(entity, id) {
    const data = getAllData(entity);
    return data.find(item => item.id === id);
}

// Créer un nouvel élément
function createData(entity, item) {
    const data = getAllData(entity);
    item.id = generateId();
    item.createdAt = new Date().toISOString();
    data.push(item);
    localStorage.setItem(CONFIG.storageKeys[entity], JSON.stringify(data));
    return item;
}

// Mettre à jour un élément
function updateData(entity, id, updates) {
    const data = getAllData(entity);
    const index = data.findIndex(item => item.id === id);
    if (index !== -1) {
        data[index] = { ...data[index], ...updates, updatedAt: new Date().toISOString() };
        localStorage.setItem(CONFIG.storageKeys[entity], JSON.stringify(data));
        return data[index];
    }
    return null;
}

// Supprimer un élément
function deleteData(entity, id) {
    const data = getAllData(entity);
    const filtered = data.filter(item => item.id !== id);
    localStorage.setItem(CONFIG.storageKeys[entity], JSON.stringify(filtered));
    return true;
}

// Données par défaut - Produits
function getDefaultProducts() {
    return [
        { id: '1', name: 'Laptop HP', description: 'Ordinateur portable performant', price: 899.99, category: '1', stock: 15, image: 'https://via.placeholder.com/300', status: 'active' },
        { id: '2', name: 'iPhone 14', description: 'Smartphone Apple dernière génération', price: 999.99, category: '2', stock: 8, image: 'https://via.placeholder.com/300', status: 'active' },
        { id: '3', name: 'Samsung TV', description: 'Télévision 55 pouces 4K', price: 699.99, category: '3', stock: 12, image: 'https://via.placeholder.com/300', status: 'active' },
        { id: '4', name: 'Casque Sony', description: 'Casque audio sans fil', price: 199.99, category: '4', stock: 25, image: 'https://via.placeholder.com/300', status: 'active' },
        { id: '5', name: 'Clavier mécanique', description: 'Clavier gaming RGB', price: 129.99, category: '5', stock: 30, image: 'https://via.placeholder.com/300', status: 'active' },
        { id: '6', name: 'Souris Logitech', description: 'Souris sans fil ergonomique', price: 79.99, category: '5', stock: 45, image: 'https://via.placeholder.com/300', status: 'active' },
        { id: '7', name: 'Tablette iPad', description: 'Tablette Apple 10.9 pouces', price: 449.99, category: '2', stock: 20, image: 'https://via.placeholder.com/300', status: 'active' },
        { id: '8', name: 'Montre Apple Watch', description: 'Montre connectée Series 8', price: 399.99, category: '2', stock: 18, image: 'https://via.placeholder.com/300', status: 'active' }
    ];
}

// Données par défaut - Catégories
function getDefaultCategories() {
    return [
        { id: '1', name: 'Ordinateurs', description: 'Ordinateurs portables et de bureau', image: 'https://via.placeholder.com/300', status: 'active' },
        { id: '2', name: 'Smartphones', description: 'Téléphones intelligents', image: 'https://via.placeholder.com/300', status: 'active' },
        { id: '3', name: 'TV & Audio', description: 'Télévisions et équipements audio', image: 'https://via.placeholder.com/300', status: 'active' },
        { id: '4', name: 'Audio', description: 'Casques et enceintes', image: 'https://via.placeholder.com/300', status: 'active' },
        { id: '5', name: 'Accessoires', description: 'Accessoires informatiques', image: 'https://via.placeholder.com/300', status: 'active' }
    ];
}

// Données par défaut - Clients
function getDefaultCustomers() {
    const dates = [];
    for (let i = 0; i < 15; i++) {
        const date = new Date();
        date.setMonth(date.getMonth() - Math.floor(Math.random() * 12));
        dates.push(date.toISOString());
    }
    
    return [
        { id: '1', firstName: 'Jean', lastName: 'Dupont', email: 'jean.dupont@email.com', phone: '0612345678', address: '123 Rue de Paris, 75001 Paris', registrationDate: dates[0], status: 'active' },
        { id: '2', firstName: 'Marie', lastName: 'Martin', email: 'marie.martin@email.com', phone: '0623456789', address: '456 Avenue des Champs, 69001 Lyon', registrationDate: dates[1], status: 'active' },
        { id: '3', firstName: 'Pierre', lastName: 'Bernard', email: 'pierre.bernard@email.com', phone: '0634567890', address: '789 Boulevard Marseille, 13001 Marseille', registrationDate: dates[2], status: 'active' },
        { id: '4', firstName: 'Sophie', lastName: 'Dubois', email: 'sophie.dubois@email.com', phone: '0645678901', address: '321 Rue Toulouse, 31000 Toulouse', registrationDate: dates[3], status: 'active' },
        { id: '5', firstName: 'Luc', lastName: 'Moreau', email: 'luc.moreau@email.com', phone: '0656789012', address: '654 Avenue Nice, 06000 Nice', registrationDate: dates[4], status: 'active' },
        { id: '6', firstName: 'Emma', lastName: 'Laurent', email: 'emma.laurent@email.com', phone: '0667890123', address: '987 Rue Bordeaux, 33000 Bordeaux', registrationDate: dates[5], status: 'active' },
        { id: '7', firstName: 'Thomas', lastName: 'Simon', email: 'thomas.simon@email.com', phone: '0678901234', address: '147 Avenue Nantes, 44000 Nantes', registrationDate: dates[6], status: 'active' },
        { id: '8', firstName: 'Julie', lastName: 'Michel', email: 'julie.michel@email.com', phone: '0689012345', address: '258 Rue Strasbourg, 67000 Strasbourg', registrationDate: dates[7], status: 'active' },
        { id: '9', firstName: 'Antoine', lastName: 'Garcia', email: 'antoine.garcia@email.com', phone: '0690123456', address: '369 Boulevard Lille, 59000 Lille', registrationDate: dates[8], status: 'active' },
        { id: '10', firstName: 'Camille', lastName: 'David', email: 'camille.david@email.com', phone: '0601234567', address: '741 Rue Rennes, 35000 Rennes', registrationDate: dates[9], status: 'active' }
    ];
}

// Données par défaut - Commandes
function getDefaultOrders() {
    // Récupérer depuis localStorage ou utiliser les données par défaut
    let customers = [];
    const customersData = localStorage.getItem(CONFIG.storageKeys.customers);
    if (customersData) {
        customers = JSON.parse(customersData);
    } else {
        customers = getDefaultCustomers();
    }
    
    let products = [];
    const productsData = localStorage.getItem(CONFIG.storageKeys.products);
    if (productsData) {
        products = JSON.parse(productsData);
    } else {
        products = getDefaultProducts();
    }
    
    const statuses = ['pending', 'processing', 'completed', 'cancelled'];
    const orders = [];
    
    for (let i = 1; i <= 25; i++) {
        const customer = customers[Math.floor(Math.random() * customers.length)];
        const numProducts = Math.floor(Math.random() * 3) + 1;
        const orderProducts = [];
        let total = 0;
        
        for (let j = 0; j < numProducts; j++) {
            const product = products[Math.floor(Math.random() * products.length)];
            const quantity = Math.floor(Math.random() * 3) + 1;
            orderProducts.push({ productId: product.id, name: product.name, quantity, price: product.price });
            total += product.price * quantity;
        }
        
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 90));
        
        orders.push({
            id: String(i),
            orderNumber: `ORD-${String(i).padStart(5, '0')}`,
            customerId: customer.id,
            customerName: `${customer.firstName} ${customer.lastName}`,
            products: orderProducts,
            total: Math.round(total * 100) / 100,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            date: date.toISOString()
        });
    }
    
    return orders;
}

// Données par défaut - Avis
function getDefaultReviews() {
    // Récupérer depuis localStorage ou utiliser les données par défaut
    let customers = [];
    const customersData = localStorage.getItem(CONFIG.storageKeys.customers);
    if (customersData) {
        customers = JSON.parse(customersData);
    } else {
        customers = getDefaultCustomers();
    }
    
    let products = [];
    const productsData = localStorage.getItem(CONFIG.storageKeys.products);
    if (productsData) {
        products = JSON.parse(productsData);
    } else {
        products = getDefaultProducts();
    }
    
    const statuses = ['approved', 'pending', 'rejected'];
    const reviews = [];
    
    for (let i = 1; i <= 20; i++) {
        const customer = customers[Math.floor(Math.random() * customers.length)];
        const product = products[Math.floor(Math.random() * products.length)];
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 60));
        
        reviews.push({
            id: String(i),
            productId: product.id,
            productName: product.name,
            customerId: customer.id,
            customerName: `${customer.firstName} ${customer.lastName}`,
            rating: Math.floor(Math.random() * 5) + 1,
            comment: `Excellent produit, je recommande ! ${i}`,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            date: date.toISOString()
        });
    }
    
    return reviews;
}

// Initialiser au chargement
initData();

