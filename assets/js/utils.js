// Fonctions utilitaires

// Formater une date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString(getCurrentLanguage(), options);
}

// Formater un prix
function formatPrice(price) {
    return new Intl.NumberFormat(getCurrentLanguage(), {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

// Obtenir la langue actuelle
function getCurrentLanguage() {
    const lang = localStorage.getItem(CONFIG.storageKeys.language) || CONFIG.defaultLanguage;
    return lang === 'ar' ? 'ar-SA' : lang === 'en' ? 'en-US' : 'fr-FR';
}

// Générer un ID unique
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Vérifier si l'utilisateur est connecté
function isAuthenticated() {
    const session = localStorage.getItem(CONFIG.storageKeys.session);
    return session !== null;
}

// Obtenir la session actuelle
function getCurrentSession() {
    const session = localStorage.getItem(CONFIG.storageKeys.session);
    return session ? JSON.parse(session) : null;
}

// Vérifier si l'utilisateur est administrateur
function isAdmin() {
    const session = getCurrentSession();
    return session && session.role === 'admin';
}

// Rediriger vers la page de connexion
function redirectToLogin() {
    // Déterminer le chemin vers login.html selon la page actuelle
    const currentPath = window.location.pathname;
    let loginPath = 'login.html';
    
    // Si on est dans le dossier pages, remonter d'un niveau
    if (currentPath.includes('/pages/')) {
        loginPath = '../login.html';
    }
    
    // Rediriger vers la page de connexion
    window.location.href = loginPath;
}

// Afficher un message de notification
function showNotification(message, type = 'success', title = '') {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => {
        notif.classList.remove('show');
        setTimeout(() => notif.remove(), 300);
    });
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Icône selon le type
    const icons = {
        success: '<i class="fas fa-check-circle"></i>',
        error: '<i class="fas fa-exclamation-circle"></i>',
        warning: '<i class="fas fa-exclamation-triangle"></i>',
        info: '<i class="fas fa-info-circle"></i>'
    };
    
    const titles = {
        success: title || (typeof t !== 'undefined' ? t('notification.success') : 'Succès'),
        error: title || (typeof t !== 'undefined' ? t('notification.error') : 'Erreur'),
        warning: title || (typeof t !== 'undefined' ? t('notification.warning') : 'Attention'),
        info: title || (typeof t !== 'undefined' ? t('notification.info') : 'Information')
    };
    
    notification.innerHTML = `
        <div class="notification-icon">${icons[type] || icons.success}</div>
        <div class="notification-content">
            ${title || titles[type] ? `<div class="notification-title">${title || titles[type]}</div>` : ''}
            <div class="notification-message">${message}</div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Afficher une modale de confirmation stylisée
function showConfirmModal(message, title = '', type = 'warning', onConfirm, onCancel, confirmText = '', cancelText = '') {
    // Supprimer les modales existantes
    const existingModal = document.getElementById('confirmModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.id = 'confirmModal';
    modal.className = 'modal';
    
    const icons = {
        warning: '<i class="fas fa-exclamation-triangle"></i>',
        danger: '<i class="fas fa-exclamation-circle"></i>',
        info: '<i class="fas fa-info-circle"></i>'
    };
    
    const iconClasses = {
        warning: 'warning',
        danger: 'danger',
        info: 'info'
    };
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-body" style="text-align: center;">
                <div class="confirm-modal-icon ${iconClasses[type] || 'warning'}">
                    ${icons[type] || icons.warning}
                </div>
                ${title ? `<h2 style="margin-bottom: 12px; font-size: 1.5rem; font-weight: 700; color: var(--text-color);">${title}</h2>` : ''}
                <p style="font-size: 0.9375rem; color: var(--text-secondary); line-height: 1.6; margin: 0;">${message}</p>
            </div>
            <div class="modal-footer">
                <button class="btn btn-white" id="confirmCancelBtn">
                    ${cancelText || (typeof t !== 'undefined' ? t('crud.cancel') : 'Annuler')}
                </button>
                <button class="btn ${type === 'danger' ? 'btn-danger' : 'btn-primary'}" id="confirmOkBtn">
                    ${confirmText || (typeof t !== 'undefined' ? t('crud.confirm') : 'Confirmer')}
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Afficher la modale
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Gérer les clics
    const cancelBtn = modal.querySelector('#confirmCancelBtn');
    const okBtn = modal.querySelector('#confirmOkBtn');
    
    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    };
    
    cancelBtn.addEventListener('click', () => {
        closeModal();
        if (onCancel) onCancel();
    });
    
    okBtn.addEventListener('click', () => {
        closeModal();
        if (onConfirm) onConfirm();
    });
    
    // Fermer en cliquant sur le fond
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
            if (onCancel) onCancel();
        }
    });
    
    // Fermer avec Escape
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            if (onCancel) onCancel();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

// Valider un email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Débounce pour les recherches
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

