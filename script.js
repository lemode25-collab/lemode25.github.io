document.addEventListener('DOMContentLoaded', () => {
    // Inicializar iconos de Feather
    feather.replace();

    // Obtener referencia al formulario
    const form = document.getElementById('ticketForm');
    const submitBtn = form.querySelector('button[type="submit"]');

    // Manejar el envío del formulario
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evitar recarga de la página

        // Cambiar estado del botón para dar feedback visual
        const originalContent = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i data-feather="loader" class="spin"></i> Procesando...';
        submitBtn.disabled = true;
        
        // Es necesario reemplazar el icono nuevo de loader
        feather.replace();

        // Agregar animación de rotación al loader
        const loader = submitBtn.querySelector('.spin');
        if (loader) {
            loader.style.animation = 'spin 1s linear infinite';
        }

        // Simular un envío de datos (ej: petición a API)
        setTimeout(() => {
            // Mostrar mensaje de éxito
            submitBtn.innerHTML = '<i data-feather="check"></i> Incidencia Registrada';
            submitBtn.classList.remove('btn-accent');
            submitBtn.style.backgroundColor = 'var(--status-low)';
            submitBtn.style.color = 'var(--bg-main)';
            
            feather.replace();

            // Limpiar el formulario
            form.reset();

            // Restaurar el botón después de 3 segundos
            setTimeout(() => {
                submitBtn.innerHTML = originalContent;
                submitBtn.disabled = false;
                submitBtn.classList.add('btn-accent');
                submitBtn.style.backgroundColor = '';
                submitBtn.style.color = '';
                feather.replace();
            }, 3000);
            
        }, 1500);
    });

    // Efecto sutil en inputs al enfocarse (resalta la tarjeta contenedora)
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            const fieldset = this.closest('fieldset');
            if(fieldset) {
                fieldset.style.borderColor = 'var(--accent)';
                fieldset.style.boxShadow = '0 0 10px rgba(0, 229, 255, 0.05)';
            }
        });

        input.addEventListener('blur', function() {
            const fieldset = this.closest('fieldset');
            if(fieldset) {
                fieldset.style.borderColor = 'var(--border)';
                fieldset.style.boxShadow = 'none';
            }
        });
    });
});
