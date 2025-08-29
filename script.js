// Selecciona todas las tarjetas
const cards = document.querySelectorAll('.card');
const infoPanel = document.getElementById('infoPanel');

cards.forEach(card => {
    card.addEventListener('click', () => {
        const title = card.getAttribute('data-title');
        const info = card.getAttribute('data-info');

        infoPanel.innerHTML = `
            <h2>${title}</h2>
            <p>${info}</p>
        `;

        // Opcional: resaltamos la tarjeta seleccionada
        cards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
    });

    // Accesibilidad: con teclado (Enter o Space)
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.click();
        }
    });
});
