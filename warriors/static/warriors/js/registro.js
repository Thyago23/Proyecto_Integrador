// JavaScript para la página de registro
document.addEventListener('DOMContentLoaded', function() {
    
    const form = document.getElementById('registrationForm');
    const submitBtn = document.getElementById('submitBtn');
    const passwordInput = document.getElementById('password');
    const passwordStrength = document.getElementById('passwordStrength');
    
    // Validación de fortaleza de contraseña
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strength = checkPasswordStrength(password);
        
        passwordStrength.className = 'password-strength password-' + strength.level;
        passwordStrength.textContent = strength.message;
    });
    
    function checkPasswordStrength(password) {
        let score = 0;
        let message = '';
        
        if (password.length === 0) {
            return { level: '', message: '' };
        }
        
        // Criterios de fortaleza
        if (password.length >= 8) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        
        if (score < 3) {
            return { level: 'weak', message: '🔴 Contraseña débil - Añade más caracteres y variedad' };
        } else if (score < 4) {
            return { level: 'medium', message: '🟡 Contraseña media - Añade números o símbolos' };
        } else {
            return { level: 'strong', message: '🟢 Contraseña fuerte' };
        }
    }
    
    // Validación en tiempo real de campos
    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('focus', function() {
            clearFieldError(this);
        });
    });
    
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Validaciones específicas por campo
        switch (field.id) {
            case 'nombre_usuario':
                if (value.length < 3) {
                    isValid = false;
                    errorMessage = 'El nombre de usuario debe tener al menos 3 caracteres';
                } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
                    isValid = false;
                    errorMessage = 'Solo se permiten letras, números y guiones bajos';
                }
                break;
                
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Por favor ingresa un correo electrónico válido';
                }
                break;
                
            case 'password':
                if (value.length < 6) {
                    isValid = false;
                    errorMessage = 'La contraseña debe tener al menos 6 caracteres';
                }
                break;
                
            case 'nombre_personaje':
                if (value.length < 2) {
                    isValid = false;
                    errorMessage = 'El nombre del personaje debe tener al menos 2 caracteres';
                } else if (value.length > 20) {
                    isValid = false;
                    errorMessage = 'El nombre del personaje no puede exceder 20 caracteres';
                }
                break;
        }
        
        if (!isValid) {
            showFieldError(field, errorMessage);
        } else {
            clearFieldError(field);
        }
        
        return isValid;
    }
    
    function showFieldError(field, message) {
        clearFieldError(field);
        
        field.style.borderColor = '#ef4444';
        field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #ef4444;
            font-size: 0.875rem;
            margin-top: 0.5rem;
            animation: shake 0.3s ease-in-out;
        `;
        
        field.parentNode.appendChild(errorDiv);
    }
    
    function clearFieldError(field) {
        field.style.borderColor = '#e5e7eb';
        field.style.boxShadow = 'none';
        
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }
    
    // Animaciones para las cartas de guerreros
    const warriorCards = document.querySelectorAll('.warrior-card');
    warriorCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 + index * 100);
    });
    
    // Efectos especiales al seleccionar guerrero
    const radioInputs = document.querySelectorAll('input[name="tipo_guerrero"]');
    radioInputs.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.checked) {
                const card = this.nextElementSibling;
                const icon = card.querySelector('.warrior-icon');
                
                // Efecto de selección
                card.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    card.style.transform = 'scale(1)';
                }, 200);
                
                // Efecto especial según el tipo
                const warriorType = this.closest('.warrior-option').dataset.type;
                createSelectionEffect(icon, warriorType);
            }
        });
    });
    
    function createSelectionEffect(element, type) {
        const rect = element.getBoundingClientRect();
        const container = element.closest('.warrior-card');
        
        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 8px;
                height: 8px;
                border-radius: 50%;
                pointer-events: none;
                left: 50%;
                top: 30%;
                z-index: 10;
            `;
            
            // Color según el tipo de guerrero
            switch (type) {
                case 'hechicero':
                    particle.style.background = '#8b5cf6';
                    particle.innerHTML = '✨';
                    particle.style.fontSize = '12px';
                    break;
                case 'guerrero':
                    particle.style.background = '#ef4444';
                    particle.innerHTML = '⚔️';
                    particle.style.fontSize = '12px';
                    break;
                case 'tanque':
                    particle.style.background = '#3b82f6';
                    particle.innerHTML = '🛡️';
                    particle.style.fontSize = '12px';
                    break;
            }
            
            const angle = (i / 6) * Math.PI * 2;
            const distance = 60 + Math.random() * 20;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            particle.style.animation = `particleExplosion 1s ease-out forwards`;
            particle.style.setProperty('--x', x + 'px');
            particle.style.setProperty('--y', y + 'px');
            
            container.appendChild(particle);
            
            setTimeout(() => particle.remove(), 1000);
        }
    }
    
    // Validación del formulario antes del envío
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isFormValid = true;
        const formData = new FormData(form);
        
        // Validar todos los campos
        inputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });
        
        // Validar que se haya seleccionado un tipo de guerrero
        const selectedWarrior = document.querySelector('input[name="tipo_guerrero"]:checked');
        if (!selectedWarrior) {
            isFormValid = false;
            showFormMessage('Por favor selecciona un tipo de guerrero', 'error');
        }
        
        if (isFormValid) {
            submitForm();
        } else {
            showFormMessage('Por favor corrige los errores antes de continuar', 'error');
        }
    });
    
    function submitForm() {
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        // Mostrar estado de carga
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
        submitBtn.disabled = true;
        
        // Simular envío (en tu implementación real, el formulario se enviará normalmente)
        setTimeout(() => {
            form.submit();
        }, 1000);
    }
    
    function showFormMessage(message, type) {
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message alert alert-${type}`;
        messageDiv.textContent = message;
        messageDiv.style.marginBottom = '1rem';
        
        form.insertBefore(messageDiv, form.firstChild);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
    
    // Agregar estilos de animación
    const styles = document.createElement('style');
    styles.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        @keyframes particleExplosion {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(calc(-50% + var(--x)), calc(-50% + var(--y))) scale(0);
            }
        }
        
        .form-message {
            animation: slideIn 0.3s ease;
        }
    `;
    document.head.appendChild(styles);
    
    // Efecto de escribir en los inputs
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value.length > 0) {
                this.style.transform = 'translateY(-1px)';
            } else {
                this.style.transform = 'translateY(0)';
            }
        });
    });
    
    // Auto-foco inteligente
    const firstInput = document.getElementById('nombre_usuario');
    if (firstInput) {
        setTimeout(() => {
            firstInput.focus();
        }, 500);
    }
});