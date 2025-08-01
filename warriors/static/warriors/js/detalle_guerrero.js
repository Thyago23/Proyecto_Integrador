// JavaScript para la página de detalle del guerrero
document.addEventListener('DOMContentLoaded', function() {
    
    // Efectos especiales para cada tipo de guerrero
    const avatarIcon = document.querySelector('.avatar-icon');
    if (avatarIcon) {
        // Efecto hover mejorado
        avatarIcon.addEventListener('mouseenter', function() {
            if (this.classList.contains('hechicero')) {
                createMagicSparkles();
            } else if (this.classList.contains('guerrero')) {
                createSwordSlash();
            } else if (this.classList.contains('tanque')) {
                createShieldRipple();
            }
        });
    }
    
    // Crear partículas mágicas para el hechicero
    function createMagicSparkles() {
        const avatar = document.querySelector('.warrior-avatar');
        for (let i = 0; i < 8; i++) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.cssText = `
                position: absolute;
                font-size: 1.5rem;
                pointer-events: none;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: sparkle 2s ease-out forwards;
                z-index: 3;
            `;
            avatar.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 2000);
        }
    }
    
    // Crear efecto de slash para el guerrero
    function createSwordSlash() {
        const avatar = document.querySelector('.warrior-avatar');
        const slash = document.createElement('div');
        slash.style.cssText = `
            position: absolute;
            width: 3px;
            height: 150px;
            background: linear-gradient(to bottom, transparent, #ef4444, transparent);
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%) rotate(45deg);
            animation: slash 0.5s ease-out;
            z-index: 3;
            box-shadow: 0 0 10px #ef4444;
        `;
        avatar.appendChild(slash);
        
        setTimeout(() => slash.remove(), 500);
    }
    
    // Crear efecto de ondas para el tanque
    function createShieldRipple() {
        const avatar = document.querySelector('.warrior-avatar');
        for (let i = 0; i < 3; i++) {
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                width: 50px;
                height: 50px;
                border: 3px solid #3b82f6;
                border-radius: 50%;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
                animation: ripple 1.5s ease-out ${i * 0.3}s forwards;
                z-index: 3;
            `;
            avatar.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 1500 + i * 300);
        }
    }
    
    // Agregar estilos de animación
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes sparkle {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            50% {
                transform: scale(1.2) rotate(180deg);
                opacity: 1;
            }
            100% {
                transform: scale(0) rotate(360deg);
                opacity: 0;
            }
        }
        
        @keyframes slash {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) rotate(45deg) scaleY(0);
            }
            50% {
                opacity: 1;
                transform: translate(-50%, -50%) rotate(45deg) scaleY(1);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) rotate(45deg) scaleY(0);
            }
        }
        
        @keyframes ripple {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(styleSheet);
    
    // Efecto parallax suave en el scroll
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const avatar = document.querySelector('.warrior-avatar');
        if (avatar) {
            avatar.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    });
    
    // Contador animado para las estadísticas
    function animateCounter(element, target, duration = 1000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = Math.floor(target);
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }
    
    // Aplicar contador a los valores de estadísticas
    const statValues = document.querySelectorAll('.stat-value');
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const valueText = entry.target.textContent;
                const value = parseInt(valueText.split('/')[0]);
                entry.target.textContent = '0' + valueText.substring(valueText.indexOf('/'));
                animateCounter(entry.target, value);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statValues.forEach(value => {
        counterObserver.observe(value);
    });
    
    // Smooth scroll para botones de acción
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Efecto de partículas de fondo
    createBackgroundParticles();
    
    function createBackgroundParticles() {
        const particleCount = 15;
        const body = document.body;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 3px;
                height: 3px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                pointer-events: none;
                animation: floatParticle ${8 + Math.random() * 6}s linear infinite;
                left: ${Math.random() * 100}%;
                top: 100%;
                z-index: 1;
                animation-delay: ${Math.random() * 8}s;
            `;
            body.appendChild(particle);
        }
        
        // Agregar animación de partículas
        const particleStyle = document.createElement('style');
        particleStyle.textContent = `
            @keyframes floatParticle {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(particleStyle);
    }
}); Animación de las barras de estadísticas
    const statFills = document.querySelectorAll('.stat-fill');
    
    // Observer para animar las estadísticas cuando entren en vista
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statFill = entry.target;
                const value = parseInt(statFill.getAttribute('data-value'));
                const maxValue = 25; // Valor máximo para las stats principales
                let percentage;
                
                // Ajustar el porcentaje según el tipo de estadística
                if (statFill.closest('.health')) {
                    percentage = (value / 150) * 100; // Vida tiene máximo 150
                } else {
                    percentage = (value / maxValue) * 100;
                }
                
                // Animar la barra
                statFill.style.width = percentage + '%';
                
                // Agregar efecto de brillo
                setTimeout(() => {
                    statFill.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.5)';
                    setTimeout(() => {
                        statFill.style.boxShadow = 'none';
                    }, 1000);
                }, 500);
            }
        });
    }, { threshold: 0.5 });
    
    statFills.forEach(fill => {
        statsObserver.observe(fill);
    });
    
    // Animación de entrada para las cartas de estadísticas
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 + index * 100);
    });
    
    // Animación de entrada para las cartas de habilidades
    const abilityCards = document.querySelectorAll('.ability-card');
    const abilityObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.3 });
    
    abilityCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.2}s`;
        abilityObserver.observe(card);
    });
    
    //