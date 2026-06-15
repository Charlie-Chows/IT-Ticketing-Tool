document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu elements
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('overlay');

    // If the mobile menu doesn't have a close button, inject one
    if (mobileMenu && !mobileMenu.querySelector('.close-menu')) {
        const closeBtn = document.createElement('button');
        closeBtn.className = 'close-menu';
        closeBtn.innerHTML = '✕';
        closeBtn.setAttribute('aria-label', 'Close menu');
        mobileMenu.insertBefore(closeBtn, mobileMenu.firstChild);
        closeBtn.addEventListener('click', closeMenu);
    }

    function closeMenu() {
        mobileMenu?.classList.remove('active');
        overlay?.classList.remove('active');
    }

    function openMenu() {
        mobileMenu?.classList.add('active');
        overlay?.classList.add('active');
    }

    if (hamburger) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            if (mobileMenu?.classList.contains('active')) closeMenu();
            else openMenu();
        });
    }

    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }

    // Close menu when any mobile nav link is clicked
    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Sticky header shadow
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
        else header.style.boxShadow = 'none';
    });

    // Scroll progress bar
    const progressBar = document.querySelector('.scroll-progress');
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (winScroll / height) * 100;
        if (progressBar) progressBar.style.width = scrolled + '%';
    });

    // Back to top
    const backBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) backBtn?.classList.add('show');
        else backBtn?.classList.remove('show');
    });
    backBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Active nav link based on current page
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) link.classList.add('active');
        else if (currentPath === 'index.html' && href === 'index.html') link.classList.add('active');
    });
});