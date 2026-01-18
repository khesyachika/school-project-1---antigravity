document.addEventListener('DOMContentLoaded', () => {
    // Active Link Handling
    const currentPage = document.body.getAttribute('data-page');
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        if (link.getAttribute('href').includes(currentPage + '.html') ||
            (currentPage === 'sun' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Mouse Move Parallax Effect for Background
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        document.body.style.backgroundPosition = `-${x * 20}px -${y * 20}px`;
    });

    // Card Hover Tilt Effect (Optional dynamic add-on)
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });
});
