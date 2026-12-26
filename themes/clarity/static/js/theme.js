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

// A line of ice, with light moving along it, under the menu link for the
// current section. Other pages, like tags, get a random one. The homepage has none.
(function() {
    const links = document.querySelectorAll('.site-nav a');
    if (!links.length) return;
    const link = document.querySelector('.site-nav a[aria-current]')
        || links[Math.floor(Math.random() * links.length)];
    link.classList.add('is-ice');
})();
