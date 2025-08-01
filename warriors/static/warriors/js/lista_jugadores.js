// JavaScript para la página de lista de jugadores/arena
document.addEventListener('DOMContentLoaded', function() {
    
    // Sistema de filtros
    const filterButtons = document.querySelectorAll('.filter-btn');
    const opponentCards = document.querySelectorAll('.opponent-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Actualizar botones activos
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrar cartas
            filterOpponents(filter);
        });
    });
    
    function filterOpponents(filter) {
        opponentCards.forEach((card, index) => {
            const cardType = card.getAttribute('data-type');
            const shouldShow = filter === 'all' || cardType === filter;
            
            if (shouldShow) {
                card.style.display = 'block';
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                    card.style.transition = 'all 0.4s ease';
                }, index * 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(-30px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
    
    // Animación de entrada para las cartas
    function animateCards() {
        const cards = document.querySelectorAll('.opponent-card, .my-character-card');
        
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px)';
            card.style.transition = `all 0.6s ease ${index * 0.1}s`;
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100 + index * 100);
        });
    }
    
    animateCards();
    
    // Efectos especiales para el personaje del usuario
    const myCharacter = document.querySelector('.my-character-card');
    if (myCharacter) {
        const characterIcon = myCharacter.querySelector('.character-icon');
        
        myCharacter.addEventListener('mouseenter', function() {
            characterIcon.style.transform = 'scale(1.1) rotate(5deg)';
            characterIcon.style.transition = 'transform 0.3s ease';
            
            // Crear partículas según el tipo
            const characterType = characterIcon.classList[1]; // hechicero, guerrero, tanque
            createCharacterParticles(myCharacter, characterType);
        });
        
        myCharacter.addEventListener('mouseleave', function() {
            characterIcon.style.transform = 'scale(1) rotate(0deg)';
        });
    }
    
    function createCharacterParticles(container, type) {
        const particleCount = 5;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                pointer-events: none;
                font-size: 1.2rem;
                z-index: 10;
                animation: particleFloat 2s ease-out forwards;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
            `;
            
            switch (type) {
                case 'hechicero':
                    particle.innerHTML = '✨';
                    break;
                case 'guerrero':
                    particle.innerHTML = '⚔️';
                    break;
                case 'tanque':
                    particle.innerHTML = '🛡️';
                    break;
                default:
                    particle.innerHTML = '⭐';
            }
            
            container.appendChild(particle);
            setTimeout(() => particle.remove(), 2000);
        }
    }
    
    // Efectos hover para cartas de oponentes
    opponentCards.forEach(card => {
        const icon = card.querySelector('.opponent-icon');
        const battleBtn = card.querySelector('.btn-battle');
        
        card.addEventListener('mouseenter', function() {
            if (icon) {
                icon.style.transform = 'scale(1.2)';
                icon.style.transition = 'transform 0.3s ease';
            }
            
            if (battleBtn && !battleBtn.classList.contains('disabled')) {
                battleBtn.style.transform = 'scale(1.05)';
                battleBtn.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.6)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
            
            if (battleBtn && !battleBtn.classList.contains('disabled')) {
                battleBtn.style.transform = 'scale(1)';
                battleBtn.style.boxShadow = '0 8px 20px rgba(239, 68, 68, 0.4)';
            }
        });
    });
    
    // Confirmación de batalla
    const battleButtons = document.querySelectorAll('.btn-battle:not(.disabled)');
    battleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const opponentCard = this.closest('.opponent-card');
            const opponentName = opponentCard.querySelector('.opponent-name').textContent;
            const opponentType = opponentCard.querySelector('.opponent-type').textContent;
            
            showBattleConfirmation(opponentName, opponentType, this.href);
        });
    });
    
    function showBattleConfirmation(opponentName, opponentType, battleUrl) {
        const modal = document.createElement('div');
        modal.className = 'battle-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <h3>⚔️ Confirmar Batalla</h3>
                    <p>¿Estás seguro de que quieres desafiar a <strong>${opponentName}</strong> (${opponentType})?</p>
                    <div class="modal-actions">
                        <button class="btn-confirm">¡A la batalla!</button>
                        <button class="btn-cancel-modal">Cancelar</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Estilos del modal
        const modalStyles = document.createElement('style');
        modalStyles.textContent = `
            .battle-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 2000;
                animation: modalFadeIn 0.3s ease;
            }
            
            .modal-overlay {
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                justify-content: center;
                align-items: center;
            }
            
            .modal-content {
                background: white;
                padding: 2rem;
                border-radius: 20px;
                text-align: center;
                max-width: 400px;
                margin: 20px;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                animation: modalSlideIn 0.3s ease;
            }
            
            .modal-content h3 {
                font-size: 1.8rem;
                margin-bottom: 1rem;
                color: #333;
            }
            
            .modal-content p {
                margin-bottom: 2rem;
                color: #666;
                line-height: 1.6;
            }
            
            .modal-actions {
                display: flex;
                gap: 1rem;
                justify-content: center;
            }
            
            .btn-confirm {
                background: linear-gradient(45deg, #ef4444, #dc2626);
                color: white;
                border: none;
                padding: 12px 25px;
                border-radius: 25px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            
            .btn-confirm:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 20px rgba(239, 68, 68, 0.4);
            }
            
            .btn-cancel-modal {
                background: #6b7280;
                color: white;
                border: none;
                padding: 12px 25px;
                border-radius: 25px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            
            .btn-cancel-modal:hover {
                background: #4b5563;
                transform: translateY(-2px);
            }
            
            @keyframes modalFadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes modalSlideIn {
                from { 
                    opacity: 0;
                    transform: translateY(-50px) scale(0.9);
                }
                to { 
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }
        `;
        document.head.appendChild(modalStyles);
        
        // Event listeners del modal
        const confirmBtn = modal.querySelector('.btn-confirm');
        const cancelBtn = modal.querySelector('.btn-cancel-modal');
        const overlay = modal.querySelector('.modal-overlay');
        
        confirmBtn.addEventListener('click', () => {
            window.location.href = battleUrl;
        });
        
        cancelBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });
        
        function closeModal() {
            modal.style.animation = 'modalFadeIn 0.3s ease reverse';
            setTimeout(() => {
                modal.remove();
                modalStyles.remove();
            }, 300);
        }
        
        // Cerrar con ESC
        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escHandler);
            }
        });
    }
    
    // Contador de oponentes
    function updateOpponentCount() {
        const visibleOpponents = document.querySelectorAll('.opponent-card[style*="display: block"], .opponent-card:not([style*="display: none"])').length;
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(btn => {
            const filter = btn.getAttribute('data-filter');
            let count = 0;
            
            if (filter === 'all') {
                count = opponentCards.length;
            } else {
                count = document.querySelectorAll(`.opponent-card[data-type="${filter}"]`).length;
            }
            
            if (count > 0) {
                btn.innerHTML = btn.innerHTML.split(' (')[0] + ` (${count})`;
            }
        });
    }
    
    updateOpponentCount();
    
    // Efecto de búsqueda en tiempo real (si se implementa más adelante)
    function addSearchFunctionality() {
        const searchInput = document.getElementById('search-opponents');
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                const searchTerm = this.value.toLowerCase();
                
                opponentCards.forEach(card => {
                    const name = card.querySelector('.opponent-name').textContent.toLowerCase();
                    const type = card.querySelector('.opponent-type').textContent.toLowerCase();
                    const owner = card.querySelector('.opponent-owner').textContent.toLowerCase();
                    
                    const matches = name.includes(searchTerm) || 
                                  type.includes(searchTerm) || 
                                  owner.includes(searchTerm);
                    
                    if (matches) {
                        card.style.display = 'block';
                        card.style.opacity = '1';
                    } else {
                        card.style.display = 'none';
                        card.style.opacity = '0';
                    }
                });
            });
        }
    }
    
    // Agregar estilos de animación para partículas
    const particleStyles = document.createElement('style');
    particleStyles.textContent = `
        @keyframes particleFloat {
            0% {
                opacity: 1;
                transform: translateY(0) rotate(0deg) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-50px) rotate(360deg) scale(0.5);
            }
        }
    `;
    document.head.appendChild(particleStyles);
    
    // Mostrar/ocultar mensajes automáticamente
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            alert.style.opacity = '0';
            alert.style.transform = 'translateY(-20px)';
            setTimeout(() => alert.remove(), 300);
        }, 5000);
    });
});