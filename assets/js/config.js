// Configuration du projet
const CONFIG = {
    // Utilisateurs par défaut
    users: [
        {
            email: 'admin@app.com',
            password: 'admin123',
            name: 'Admin',
            role: 'admin'
        },
        {
            email: 'user@app.com',
            password: 'user123',
            name: 'User',
            role: 'user'
        }
    ],
    
    // Clés localStorage
    storageKeys: {
        session: 'ecommerce_session',
        language: 'ecommerce_language',
        products: 'ecommerce_products',
        orders: 'ecommerce_orders',
        customers: 'ecommerce_customers',
        categories: 'ecommerce_categories',
        reviews: 'ecommerce_reviews'
    },
    
    // Langue par défaut
    defaultLanguage: 'fr',
    
    // Options de pagination
    paginationOptions: [10, 25, 50],
    defaultPagination: 10
};

