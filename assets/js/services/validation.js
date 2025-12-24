// Service de validation des formulaires

const validators = {
    required: (value) => {
        if (!value || (typeof value === 'string' && value.trim() === '')) {
            return t('validation.required');
        }
        return null;
    },
    
    email: (value) => {
        if (!value) return t('validation.emailRequired');
        if (!isValidEmail(value)) {
            return t('validation.emailInvalid');
        }
        return null;
    },
    
    minLength: (min) => (value) => {
        if (!value || value.length < min) {
            return t('validation.passwordMinLength');
        }
        return null;
    },
    
    number: (value) => {
        if (value === '' || value === null || value === undefined) {
            return t('validation.required');
        }
        const num = parseFloat(value);
        if (isNaN(num) || num < 0) {
            return t('validation.priceInvalid');
        }
        return null;
    },
    
    integer: (value) => {
        if (value === '' || value === null || value === undefined) {
            return t('validation.required');
        }
        const num = parseInt(value);
        if (isNaN(num) || num < 0) {
            return t('validation.stockInvalid');
        }
        return null;
    }
};

// Valider un champ
function validateField(input, rules) {
    const value = input.type === 'checkbox' ? input.checked : input.value;
    const errorElement = input.parentElement.querySelector('.error-message') || 
                        document.getElementById(input.id + 'Error');
    
    for (const rule of rules) {
        const error = typeof rule === 'function' ? rule(value) : rule(value);
        if (error) {
            if (errorElement) errorElement.textContent = error;
            input.classList.add('error');
            return false;
        }
    }
    
    if (errorElement) errorElement.textContent = '';
    input.classList.remove('error');
    return true;
}

// Valider un formulaire complet
function validateForm(form, fields) {
    let isValid = true;
    
    for (const [fieldName, rules] of Object.entries(fields)) {
        const input = form.querySelector(`[name="${fieldName}"]`);
        if (input) {
            if (!validateField(input, rules)) {
                isValid = false;
            }
        }
    }
    
    return isValid;
}

