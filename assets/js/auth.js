// Gestion de l'authentification

// Vérifier l'authentification au chargement
document.addEventListener('DOMContentLoaded', function() {
    // Vérifier que CONFIG est chargé
    if (typeof CONFIG === 'undefined') {
        console.error('CONFIG n\'est pas défini. Vérifiez que config.js est chargé avant auth.js');
        return;
    }
    
    // Si on est sur la page de connexion
    if (document.getElementById('loginForm')) {
        initLogin();
    } else {
        // Vérifier la session sur les autres pages (dashboard et pages CRUD)
        checkSession();
    }
});

// Initialiser le formulaire de connexion
function initLogin() {
    const form = document.getElementById('loginForm');
    if (!form) {
        console.error('Le formulaire de connexion n\'a pas été trouvé');
        return;
    }
    
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    if (!emailInput || !passwordInput) {
        console.error('Les champs du formulaire n\'ont pas été trouvés');
        return;
    }
    
    // Si déjà connecté, rediriger vers le dashboard
    if (isAuthenticated()) {
        window.location.href = 'dashboard.html';
        return;
    }
    
    // Empêcher la soumission par défaut
    form.addEventListener('submit', function(e) {
        console.log('Formulaire soumis');
        e.preventDefault();
        e.stopPropagation();
        const result = handleLogin(e);
        console.log('Résultat handleLogin:', result);
        return false;
    });
    
    // Ajouter aussi un gestionnaire de clic sur le bouton pour plus de sécurité
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            console.log('Bouton cliqué');
            e.preventDefault();
            const form = document.getElementById('loginForm');
            if (form) {
                form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
            }
        });
    }
    
    // Validation en temps réel
    if (emailInput) {
        emailInput.addEventListener('blur', () => validateEmail(emailInput));
    }
    if (passwordInput) {
        passwordInput.addEventListener('blur', () => validatePassword(passwordInput));
    }
    
    // Permettre la soumission avec Enter
    form.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleLogin(e);
        }
    });
}

// Gérer la connexion (fonction globale)
window.handleLogin = function handleLogin(e) {
    console.log('handleLogin appelé');
    
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    if (!emailInput || !passwordInput) {
        console.error('Les champs email ou password ne sont pas trouvés');
        alert('Erreur : Les champs du formulaire ne sont pas trouvés');
        return false;
    }
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    console.log('Email:', email);
    console.log('Password:', password ? '***' : 'vide');
    
    // Validation
    if (!validateEmail(emailInput)) {
        console.log('Validation email échouée');
        return false;
    }
    if (!validatePassword(passwordInput)) {
        console.log('Validation password échouée');
        return false;
    }
    
    // Vérifier que CONFIG.users existe
    if (!CONFIG || !CONFIG.users) {
        console.error('CONFIG.users n\'est pas défini');
        const errorMsg = typeof t !== 'undefined' ? t('crud.error') : 'Erreur de configuration';
        if (typeof showNotification !== 'undefined') {
            showNotification(errorMsg, 'error');
        } else {
            alert(errorMsg);
        }
        return false;
    }
    
    console.log('CONFIG.users:', CONFIG.users);
    
    // Chercher l'utilisateur
    const user = CONFIG.users.find(u => u.email === email && u.password === password);
    
    console.log('Utilisateur trouvé:', user ? 'Oui' : 'Non');
    
    if (user) {
        // Créer la session
        const session = {
            email: user.email,
            name: user.name,
            role: user.role,
            loginTime: new Date().toISOString()
        };
        
        console.log('Session créée:', session);
        localStorage.setItem(CONFIG.storageKeys.session, JSON.stringify(session));
        
        console.log('Redirection vers dashboard...');
        
        // Afficher une notification de succès
        const successMsg = typeof t !== 'undefined' ? t('auth.loginSuccess') : 'Connexion réussie !';
        const successTitle = typeof t !== 'undefined' ? t('auth.welcome') : 'Bienvenue';
        if (typeof showNotification !== 'undefined') {
            showNotification(successMsg, 'success', successTitle);
            // Rediriger vers le dashboard après un court délai
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 500);
        } else {
            // Rediriger directement si showNotification n'est pas disponible
            window.location.href = 'dashboard.html';
        }
        return true;
    } else {
        // Utiliser une fonction de traduction sécurisée
        const errorMsg = typeof t !== 'undefined' ? t('auth.invalidCredentials') : 'Email ou mot de passe incorrect';
        const errorTitle = typeof t !== 'undefined' ? t('auth.loginError') : 'Erreur de connexion';
        console.log('Erreur:', errorMsg);
        if (typeof showNotification !== 'undefined') {
            showNotification(errorMsg, 'error', errorTitle);
        } else {
            alert(errorMsg);
        }
        return false;
    }
}

// Valider l'email
function validateEmail(input) {
    const email = input.value.trim();
    const errorElement = document.getElementById('emailError');
    
    if (!email) {
        const msg = typeof t !== 'undefined' ? t('validation.emailRequired') : 'L\'email est obligatoire';
        if (errorElement) errorElement.textContent = msg;
        input.classList.add('error');
        return false;
    }
    
    if (!isValidEmail(email)) {
        const msg = typeof t !== 'undefined' ? t('validation.emailInvalid') : 'L\'email n\'est pas valide';
        if (errorElement) errorElement.textContent = msg;
        input.classList.add('error');
        return false;
    }
    
    if (errorElement) errorElement.textContent = '';
    input.classList.remove('error');
    return true;
}

// Valider le mot de passe
function validatePassword(input) {
    const password = input.value;
    const errorElement = document.getElementById('passwordError');
    
    if (!password) {
        const msg = typeof t !== 'undefined' ? t('validation.passwordRequired') : 'Le mot de passe est obligatoire';
        if (errorElement) errorElement.textContent = msg;
        input.classList.add('error');
        return false;
    }
    
    if (password.length < 6) {
        const msg = typeof t !== 'undefined' ? t('validation.passwordMinLength') : 'Le mot de passe doit contenir au moins 6 caractères';
        if (errorElement) errorElement.textContent = msg;
        input.classList.add('error');
        return false;
    }
    
    if (errorElement) errorElement.textContent = '';
    input.classList.remove('error');
    return true;
}

// Vérifier la session (sans redirection forcée)
function checkSession() {
    const userInfoSection = document.getElementById('userInfoSection');
    const userNameElement = document.getElementById('userName');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (isAuthenticated()) {
        // Utilisateur connecté
        const session = getCurrentSession();
        
        // Afficher les éléments pour utilisateur connecté
        if (userInfoSection) userInfoSection.style.display = 'flex';
        if (userNameElement && session) {
            userNameElement.textContent = session.name;
        }
        if (logoutBtn) {
            logoutBtn.style.display = 'inline-block';
            logoutBtn.addEventListener('click', handleLogout);
        }
        if (loginBtn) loginBtn.style.display = 'none';
    } else {
        // Utilisateur non connecté
        if (userInfoSection) userInfoSection.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'none';
        if (loginBtn) {
            loginBtn.style.display = 'inline-block';
        }
    }
}

// Gérer la déconnexion
function handleLogout() {
    const confirmMsg = typeof t !== 'undefined' ? t('auth.logoutConfirm') : 'Êtes-vous sûr de vouloir vous déconnecter ?';
    const confirmTitle = typeof t !== 'undefined' ? t('auth.logoutTitle') : 'Déconnexion';
    
    if (typeof showConfirmModal !== 'undefined') {
        const logoutText = typeof t !== 'undefined' ? t('nav.logout') : 'Déconnecter';
        const cancelText = typeof t !== 'undefined' ? t('crud.cancel') : 'Annuler';
        
        showConfirmModal(
            confirmMsg,
            confirmTitle,
            'warning',
            () => {
                // Confirmer la déconnexion
                localStorage.removeItem(CONFIG.storageKeys.session);
                
                // Afficher une notification de succès
                const successMsg = typeof t !== 'undefined' ? t('auth.logoutSuccess') : 'Déconnexion réussie';
                const successTitle = typeof t !== 'undefined' ? t('auth.goodbye') : 'À bientôt';
                showNotification(successMsg, 'info', successTitle);
                
                // Déterminer le chemin vers login.html selon la page actuelle
                const currentPath = window.location.pathname;
                let loginPath = 'login.html';
                
                // Si on est dans le dossier pages, remonter d'un niveau
                if (currentPath.includes('/pages/')) {
                    loginPath = '../login.html';
                }
                
                // Rediriger vers la page de connexion après un court délai
                setTimeout(() => {
                    window.location.href = loginPath;
                }, 800);
            },
            () => {
                // Annuler la déconnexion (rien à faire)
            },
            logoutText,
            cancelText
        );
    } else {
        // Fallback vers confirm natif si showConfirmModal n'est pas disponible
        if (confirm(confirmMsg)) {
            localStorage.removeItem(CONFIG.storageKeys.session);
            const currentPath = window.location.pathname;
            let loginPath = 'login.html';
            if (currentPath.includes('/pages/')) {
                loginPath = '../login.html';
            }
            window.location.href = loginPath;
        }
    }
}

