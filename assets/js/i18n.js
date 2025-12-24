// Système d'internationalisation

let translations = {};
let currentLanguage = CONFIG.defaultLanguage;

// Charger les traductions
async function loadTranslations(lang) {
    try {
        const response = await fetch(`assets/locales/${lang}.json`);
        translations = await response.json();
        currentLanguage = lang;
        localStorage.setItem(CONFIG.storageKeys.language, lang);
        applyTranslations();
        applyRTL(lang);
    } catch (error) {
        console.error('Erreur lors du chargement des traductions:', error);
    }
}

// Fonction de traduction
function t(key) {
    const keys = key.split('.');
    let value = translations;
    
    for (const k of keys) {
        if (value && typeof value === 'object') {
            value = value[k];
        } else {
            return key; // Retourner la clé si la traduction n'existe pas
        }
    }
    
    return value || key;
}

// Appliquer les traductions à la page
function applyTranslations() {
    // Traduire les éléments avec data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.textContent = t(key);
    });
    
    // Traduire les placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        element.placeholder = t(key);
    });
    
    // Traduire les titres
    document.querySelectorAll('[data-i18n-title]').forEach(element => {
        const key = element.getAttribute('data-i18n-title');
        element.title = t(key);
    });
}

// Appliquer RTL pour l'arabe
function applyRTL(lang) {
    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', lang);
    }
}

// Initialiser i18n
document.addEventListener('DOMContentLoaded', function() {
    // Charger la langue sauvegardée ou la langue par défaut
    const savedLang = localStorage.getItem(CONFIG.storageKeys.language) || CONFIG.defaultLanguage;
    loadTranslations(savedLang);
    
    // Gérer le sélecteur de langue
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.value = savedLang;
        languageSelect.addEventListener('change', function() {
            loadTranslations(this.value);
        });
    }
});

