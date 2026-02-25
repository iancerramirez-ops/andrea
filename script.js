document.addEventListener('DOMContentLoaded', () => {
    // Array de tareas inicial (Modos de Limpieza)
    let defaultTasks = [
        { text: "Lavar los platos", icon: "🍽️" },
        { text: "Barrer la sala", icon: "🧹" },
        { text: "Limpiar los vidrios", icon: "🪟" },
        { text: "Sacar la basura", icon: "🗑️" },
        { text: "Doblar la ropa", icon: "👕" },
        { text: "Limpiar el baño", icon: "🧼" }
    ];

    let currentTasks = [...defaultTasks];
    let previousTaskIndex = -1;

    // Elementos del DOM
    const diceContainer = document.getElementById('dice-container');
    const diceIcon = document.getElementById('dice-icon');
    const diceText = document.getElementById('dice-text');
    const rollBtn = document.getElementById('roll-btn');
    const messageContainer = document.getElementById('message-container');

    // Modal de Tareas (Ajustes)
    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const closeSettingsBtn = document.getElementById('close-settings-btn');
    const saveSettingsBtn = document.getElementById('save-settings-btn');
    const tasksListContainer = document.getElementById('tasks-list-container');

    // Función principal para lanzar el dado
    function lanzarDado() {
        if (currentTasks.length === 0) return;

        // Desactivar botón y preparar interfaz
        rollBtn.disabled = true;
        messageContainer.classList.add('hidden');
        messageContainer.textContent = '';
        diceContainer.classList.add('rolling');

        // Configuración de la animación
        const rollDuration = 1500; // 1.5 segundos girando
        const intervalTime = 80; // Cambio de icono súper rápido para efecto de "blur" o movimiento

        let elapsed = 0;

        // Intervalo de cambio rápido de iconos
        const animationInterval = setInterval(() => {
            const randomDummyIndex = Math.floor(Math.random() * currentTasks.length);
            diceIcon.textContent = currentTasks[randomDummyIndex].icon;
            diceText.textContent = "...";
            elapsed += intervalTime;

            if (elapsed >= rollDuration) {
                clearInterval(animationInterval);
                finalizarLanzamiento();
            }
        }, intervalTime);
    }

    // Termina de lanzar el dado y evalúa resultado
    function finalizarLanzamiento() {
        const resultadoIndex = Math.floor(Math.random() * currentTasks.length);
        const tareaFinal = currentTasks[resultadoIndex];

        // Remover animación
        diceContainer.classList.remove('rolling');

        // Mostrar tarea elegida
        diceIcon.textContent = tareaFinal.icon;
        diceText.textContent = tareaFinal.text;

        // Lógica "Doble o Nada"
        if (resultadoIndex === previousTaskIndex) {
            messageContainer.textContent = "¡Doble o Nada! ¡Te salvaste por hoy! 🎉";
            messageContainer.classList.remove('hidden');
            previousTaskIndex = -1; // Reset para el siguiente turno
        } else {
            previousTaskIndex = resultadoIndex;
        }

        rollBtn.disabled = false;
    }

    // Cargar la vista de ajustes
    function renderSettings() {
        tasksListContainer.innerHTML = '';
        currentTasks.forEach((task, index) => {
            const group = document.createElement('div');
            group.className = 'task-input-group';

            // Input de Icono/Emoji
            const iconInput = document.createElement('input');
            iconInput.type = 'text';
            iconInput.value = task.icon;
            iconInput.style.flex = '0 0 50px';
            iconInput.style.textAlign = 'center';
            iconInput.dataset.type = 'icon';
            iconInput.maxLength = 2; // Para emojis

            // Input de Texto
            const textInput = document.createElement('input');
            textInput.type = 'text';
            textInput.value = task.text;
            textInput.dataset.type = 'text';
            textInput.style.flex = '1';

            group.appendChild(iconInput);
            group.appendChild(textInput);
            tasksListContainer.appendChild(group);
        });
    }

    // Guardar las nuevas tareas del modal
    function saveSettings() {
        const newTasks = [];
        const inputsGroup = tasksListContainer.querySelectorAll('.task-input-group');
        inputsGroup.forEach(group => {
            const icon = group.querySelector('input[data-type="icon"]').value.trim();
            const text = group.querySelector('input[data-type="text"]').value.trim();

            if (text !== '') { // Ignorar entradas vacías
                newTasks.push({ icon: icon || '✨', text: text });
            }
        });

        if (newTasks.length > 0) {
            currentTasks = newTasks;
            previousTaskIndex = -1; // Resetear la memoria de "Doble o Nada"
            diceIcon.textContent = '🎲';
            diceText.textContent = '¿Qué toca hoy?';
            settingsModal.classList.add('hidden');
        } else {
            alert('¡Andrea necesita al menos una tarea! No puedes dejarlo vacío.');
        }
    }

    // Asignación de Event Listeners
    rollBtn.addEventListener('click', lanzarDado);

    settingsBtn.addEventListener('click', () => {
        renderSettings();
        settingsModal.classList.remove('hidden');
    });

    closeSettingsBtn.addEventListener('click', () => {
        settingsModal.classList.add('hidden');
    });

    saveSettingsBtn.addEventListener('click', saveSettings);
});
