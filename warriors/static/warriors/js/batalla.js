// JavaScript para la página de batalla con animaciones
document.addEventListener('DOMContentLoaded', function() {
    
    const startBattleBtn = document.getElementById('startBattleBtn');
    const battleForm = document.getElementById('battleForm');
    const logContent = document.getElementById('logContent');
    const myFighterIcon = document.getElementById('myFighterIcon');
    const opponentFighterIcon = document.getElementById('opponentFighterIcon');
    const myHealthBar = document.getElementById('myHealth');
    const opponentHealthBar = document.getElementById('opponentHealth');
    const battleResultModal = document.getElementById('battleResultModal');
    
    let battleInProgress = false;
    let battleRounds = [];
    let currentRound = 0;
    
    // Inicializar animaciones de entrada
    initializeEntryAnimations();
    
    // Event listener para iniciar batalla
    startBattleBtn.addEventListener('click', function() {
        if (!battleInProgress) {
            startBattle();
        }
    });
    
    function initializeEntryAnimations() {
        // Animación de entrada para los fighters
        const fighters = document.querySelectorAll('.fighter');
        fighters.forEach((fighter, index) => {
            fighter.style.opacity = '0';
            fighter.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                fighter.style.transition = 'all 0.8s ease';
                fighter.style.opacity = '1';
                fighter.style.transform = 'translateY(0)';
            }, 200 + index * 300);
        });
        
        // Animación del VS
        const vsText = document.querySelector('.vs-text');
        if (vsText) {
            setTimeout(() => {
                vsText.style.animation = 'vsGlow 1.5s ease-in-out infinite alternate, bounceIn 1s ease';
            }, 800);
        }
    }
    
    function startBattle() {
        battleInProgress = true;
        startBattleBtn.disabled = true;
        startBattleBtn.textContent = 'Batalla en Curso...';
        
        // Limpiar log anterior
        logContent.innerHTML = '<p class="log-entry">¡La batalla comienza!</p>';
        
        // Simular batalla con animaciones
        simulateBattle();
    }
    
    async function simulateBattle() {
        // Obtener datos de los personajes del DOM
        const myFighter = {
            name: document.querySelector('.fighter-left .fighter-name').textContent,
            type: document.querySelector('.fighter-left .fighter-type').textContent,
            health: 100,
            maxHealth: 100
        };
        
        const opponent = {
            name: document.querySelector('.fighter-right .fighter-name').textContent,
            type: document.querySelector('.fighter-right .fighter-type').textContent,
            health: 100,
            maxHealth: 100
        };
        
        // Generar secuencia de batalla
        generateBattleSequence(myFighter, opponent);
        
        // Ejecutar rounds con animaciones
        for (let i = 0; i < battleRounds.length; i++) {
            await executeRound(battleRounds[i], i);
            
            if (myFighter.health <= 0 || opponent.health <= 0) {
                break;
            }
            
            // Pausa entre rounds
            await sleep(1500);
        }
        
        // Enviar resultado real al servidor
        setTimeout(() => {
            battleForm.submit();
        }, 2000);
    }
    
    function generateBattleSequence(myFighter, opponent) {
        battleRounds = [];
        let round = 1;
        
        while (myFighter.health > 0 && opponent.health > 0 && round <= 10) {
            const roundData = {
                round: round,
                attacker: Math.random() > 0.5 ? 'my' : 'opponent',
                damage: Math.floor(Math.random() * 25) + 10,
                isCritical: Math.random() > 0.8,
                attackType: getRandomAttackType()
            };
            
            if (roundData.isCritical) {
                roundData.damage = Math.floor(roundData.damage * 1.5);
            }
            
            if (roundData.attacker === 'my') {
                opponent.health = Math.max(0, opponent.health - roundData.damage);
                roundData.targetHealth = opponent.health;
                roundData.attackerName = myFighter.name;
                roundData.targetName = opponent.name;
            } else {
                myFighter.health = Math.max(0, myFighter.health - roundData.damage);
                roundData.targetHealth = myFighter.health;
                roundData.attackerName = opponent.name;
                roundData.targetName = myFighter.name;
            }
            
            battleRounds.push(roundData);
            round++;
        }
        
        // Determinar ganador
        if (myFighter.health > opponent.health) {
            battleRounds.push({
                type: 'victory',
                winner: 'my',
                winnerName: myFighter.name
            });
        } else {
            battleRounds.push({
                type: 'victory',
                winner: 'opponent',
                winnerName: opponent.name
            });
        }
    }
    
    function getRandomAttackType() {
        const attacks = [
            'ataque básico', 'golpe crítico', 'hechizo', 'combo devastador',
            'ataque sorpresa', 'contraataque', 'habilidad especial'
        ];
        return attacks[Math.floor(Math.random() * attacks.length)];
    }
    
    async function executeRound(roundData, index) {
        if (roundData.type === 'victory') {
            await showVictory(roundData);
            return;
        }
        
        // Animación de ataque
        await animateAttack(roundData);
        
        // Actualizar barras de vida
        updateHealthBars(roundData);
        
        // Agregar entrada al log
        addLogEntry(roundData);
        
        // Efectos especiales
        if (roundData.isCritical) {
            await showCriticalEffect(roundData.attacker);
        }
    }
    
    async function animateAttack(roundData) {
        const attacker = roundData.attacker === 'my' ? myFighterIcon : opponentFighterIcon;
        const target = roundData.attacker === 'my' ? opponentFighterIcon : myFighterIcon;
        
        // Preparación del atacante
        attacker.style.transform = 'scale(1.2) translateX(' + (roundData.attacker === 'my' ? '20px' : '-20px') + ')';
        attacker.style.transition = 'transform 0.3s ease';
        
        await sleep(300);
        
        // Ataque
        attacker.style.transform = 'scale(1.3) translateX(' + (roundData.attacker === 'my' ? '40px' : '-40px') + ')';
        
        // Crear efecto visual del ataque
        createAttackEffect(roundData);
        
        await sleep(200);
        
        // Impacto en el objetivo
        target.style.transform = 'scale(0.9) translateX(' + (roundData.attacker === 'my' ? '10px' : '-10px') + ')';
        target.style.transition = 'transform 0.2s ease';
        target.style.filter = 'brightness(1.5) hue-rotate(90deg)';
        
        // Crear efecto de daño
        createDamageEffect(target, roundData.damage, roundData.isCritical);
        
        await sleep(400);
        
        // Restaurar posiciones
        attacker.style.transform = 'scale(1) translateX(0)';
        target.style.transform = 'scale(1) translateX(0)';
        target.style.filter = 'none';
        
        await sleep(200);
    }
    
    function createAttackEffect(roundData) {
        const arena = document.querySelector('.battle-arena');
        const effect = document.createElement('div');
        
        effect.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 3rem;
            z-index: 10;
            pointer-events: none;
            animation: attackEffect 0.8s ease-out forwards;
        `;
        
        // Diferentes efectos según el tipo de ataque
        switch (roundData.attackType) {
            case 'hechizo':
                effect.innerHTML = '✨💫✨';
                effect.style.color = '#8b5cf6';
                break;
            case 'golpe crítico':
                effect.innerHTML = '💥';
                effect.style.color = '#ef4444';
                break;
            case 'combo devastador':
                effect.innerHTML = '⚔️💥⚔️';
                effect.style.color = '#f59e0b';
                break;
            default:
                effect.innerHTML = '💢';
                effect.style.color = '#06b6d4';
        }
        
        arena.appendChild(effect);
        setTimeout(() => effect.remove(), 800);
    }
    
    function createDamageEffect(target, damage, isCritical) {
        const damageText = document.createElement('div');
        
        damageText.style.cssText = `
            position: absolute;
            top: -30px;
            left: 50%;
            transform: translateX(-50%);
            font-size: ${isCritical ? '2rem' : '1.5rem'};
            font-weight: bold;
            color: ${isCritical ? '#ff0000' : '#ff6600'};
            z-index: 15;
            pointer-events: none;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
            animation: damageFloat 2s ease-out forwards;
        `;
        
        damageText.textContent = `-${damage}${isCritical ? ' ¡CRÍTICO!' : ''}`;
        
        target.parentNode.style.position = 'relative';
        target.parentNode.appendChild(damageText);
        
        setTimeout(() => damageText.remove(), 2000);
    }
    
    async function showCriticalEffect(attacker) {
        const arena = document.querySelector('.battle-arena');
        const flash = document.createElement('div');
        
        flash.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: radial-gradient(circle, rgba(255, 255, 0, 0.3) 0%, transparent 70%);
            z-index: 5;
            pointer-events: none;
            animation: criticalFlash 0.5s ease-out;
        `;
        
        arena.appendChild(flash);
        setTimeout(() => flash.remove(), 500);
        
        // Shake effect
        arena.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            arena.style.animation = '';
        }, 500);
    }
    
    function updateHealthBars(roundData) {
        const healthPercentage = (roundData.targetHealth / 100) * 100;
        const healthBar = roundData.attacker === 'my' ? opponentHealthBar : myHealthBar;
        
        healthBar.style.width = healthPercentage + '%';
        
        // Cambiar color según la salud
        if (healthPercentage > 60) {
            healthBar.style.background = 'linear-gradient(45deg, #10b981, #059669)';
        } else if (healthPercentage > 30) {
            healthBar.style.background = 'linear-gradient(45deg, #f59e0b, #d97706)';
        } else {
            healthBar.style.background = 'linear-gradient(45deg, #ef4444, #dc2626)';
        }
    }
    
    function addLogEntry(roundData) {
        const entry = document.createElement('p');
        entry.className = 'log-entry damage';
        
        let message = `${roundData.attackerName} usa ${roundData.attackType} contra ${roundData.targetName}`;
        message += ` causando ${roundData.damage} de daño`;
        
        if (roundData.isCritical) {
            message += ' ¡CRÍTICO!';
            entry.classList.add('special');
        }
        
        entry.textContent = message;
        logContent.appendChild(entry);
        
        // Auto scroll
        logContent.scrollTop = logContent.scrollHeight;
    }
    
    async function showVictory(victoryData) {
        // Animación de victoria
        const winner = victoryData.winner === 'my' ? myFighterIcon : opponentFighterIcon;
        const loser = victoryData.winner === 'my' ? opponentFighterIcon : myFighterIcon;
        
        // Animación del ganador
        winner.style.animation = 'victoryDance 2s ease-in-out infinite';
        winner.style.filter = 'brightness(1.5) drop-shadow(0 0 20px gold)';
        
        // Animación del perdedor
        loser.style.animation = 'defeat 1s ease-out forwards';
        loser.style.filter = 'brightness(0.5) grayscale(100%)';
        
        // Efectos de confeti
        createConfetti();
        
        // Actualizar log
        const entry = document.createElement('p');
        entry.className = 'log-entry special';
        entry.textContent = `¡${victoryData.winnerName} es el vencedor!`;
        logContent.appendChild(entry);
        
        // Mostrar modal de resultado (simulado)
        setTimeout(() => {
            showResultModal(victoryData);
        }, 3000);
    }
    
    function createConfetti() {
        const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: -10px;
                z-index: 1000;
                animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            `;
            
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 5000);
        }
    }
    
    function showResultModal(victoryData) {
        const modal = battleResultModal;
        const resultIcon = document.getElementById('resultIcon');
        const resultTitle = document.getElementById('resultTitle');
        const resultMessage = document.getElementById('resultMessage');
        
        if (victoryData.winner === 'my') {
            resultIcon.textContent = '🏆';
            resultTitle.textContent = '¡VICTORIA!';
            resultMessage.textContent = `¡Felicidades! ${victoryData.winnerName} ha triunfado en esta épica batalla.`;
            modal.querySelector('.modal-content').style.borderColor = '#10b981';
        } else {
            resultIcon.textContent = '💀';
            resultTitle.textContent = 'DERROTA';
            resultMessage.textContent = `${victoryData.winnerName} ha demostrado ser superior en combate. ¡Entrena y regresa más fuerte!`;
            modal.querySelector('.modal-content').style.borderColor = '#ef4444';
        }
        
        modal.style.display = 'block';
    }
    
    // Función helper para pausas
    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    // Agregar estilos de animación
    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        @keyframes attackEffect {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(0.5);
            }
            50% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.2);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(1.5);
            }
        }
        
        @keyframes damageFloat {
            0% {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            100% {
                opacity: 0;
                transform: translateX(-50%) translateY(-80px);
            }
        }
        
        @keyframes criticalFlash {
            0%, 100% {
                opacity: 0;
            }
            50% {
                opacity: 1;
            }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
        
        @keyframes victoryDance {
            0%, 100% {
                transform: scale(1) rotate(0deg);
            }
            25% {
                transform: scale(1.1) rotate(5deg);
            }
            75% {
                transform: scale(1.1) rotate(-5deg);
            }
        }
        
        @keyframes defeat {
            0% {
                transform: scale(1) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: scale(0.8) rotate(-15deg);
                opacity: 0.3;
            }
        }
        
        @keyframes confettiFall {
            0% {
                transform: translateY(-10px) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
        
        @keyframes bounceIn {
            0% {
                transform: scale(0.3);
                opacity: 0;
            }
            50% {
                transform: scale(1.05);
            }
            70% {
                transform: scale(0.9);
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(animationStyles);
    
    // Event listener para botón de nueva batalla
    const battleAgainBtn = document.getElementById('battleAgainBtn');
    if (battleAgainBtn) {
        battleAgainBtn.addEventListener('click', function() {
            location.reload();
        });
    }
});