// Theme toggle functionality with smooth rotation animation
(function() {
    const toggle = document.getElementById('theme-toggle');

    if (!toggle) return;

    toggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        // Add rotation animation
        toggle.classList.add('rotating');

        // Update theme
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Remove rotation class after animation completes
        setTimeout(() => {
            toggle.classList.remove('rotating');
        }, 300);
    });
})();
