document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursor = document.getElementById('custom-cursor');
    const follower = document.getElementById('custom-cursor-follower');
    const hoverElements = document.querySelectorAll('.cursor-hover');

    // Only enable custom cursor if not on a touch device
    if (window.matchMedia("(pointer: fine)").matches) {
        document.body.classList.add('custom-cursor-active');
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';

            // Add a slight delay to the follower
            setTimeout(() => {
                follower.style.left = e.clientX + 'px';
                follower.style.top = e.clientY + 'px';
            }, 50);
        });

        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(2)';
                cursor.style.backgroundColor = 'transparent';
                cursor.style.border = '1px solid #f5f5f5';

                follower.style.transform = 'translate(-50%, -50%) scale(0.5)';
                follower.style.backgroundColor = '#f5f5f5';
            });

            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.backgroundColor = '#f5f5f5';
                cursor.style.border = 'none';

                follower.style.transform = 'translate(-50%, -50%) scale(1)';
                follower.style.backgroundColor = 'transparent';
            });
        });
    }

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    let isMenuOpen = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.style.transform = 'translateY(0)';
            mobileBtn.innerText = '✕';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        } else {
            mobileMenu.style.transform = 'translateY(100%)';
            mobileBtn.innerText = '☰';
            document.body.style.overflow = '';
        }
    }

    mobileBtn.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) toggleMenu();
        });
    });

    // Parallax and Scroll Effects
    const parallaxBgs = document.querySelectorAll('.parallax-bg');
    const parallaxContents = document.querySelectorAll('.parallax-content');
    const revealSections = document.querySelectorAll('.reveal-section');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;

        // Navbar bg changes on scroll
        if (scrollY > 50) {
            navbar.classList.add('bg-dark/80', 'backdrop-blur-md');
            navbar.classList.remove('mix-blend-difference');
        } else {
            navbar.classList.remove('bg-dark/80', 'backdrop-blur-md');
            navbar.classList.add('mix-blend-difference');
        }

        // Parallax Backgrounds (move relative to their container)
        parallaxBgs.forEach(bg => {
            const container = bg.closest('.parallax-container');
            if (container) {
                const containerRect = container.getBoundingClientRect();
                const containerTop = containerRect.top;
                const containerHeight = containerRect.height;
                const windowHeight = window.innerHeight;

                // Only apply parallax if container is visible
                if (containerTop < windowHeight && containerTop + containerHeight > 0) {
                    // Calculate position relative to the middle of the screen
                    const offset = (containerTop - windowHeight / 2) * 0.4;
                    bg.style.transform = `translateY(${-offset}px)`;
                }
            }
        });

        // Parallax Content
        parallaxContents.forEach(content => {
            let yPos = scrollY * -0.2;
            content.style.transform = `translateY(${yPos}px)`;
        });

        // Reveal Sections on Scroll
        revealSections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            // Trigger when section is a certain amount visible
            if (sectionTop < windowHeight * 0.8) {
                section.classList.add('active');
            }
        });
    });

    // Initial check for visible sections
    window.dispatchEvent(new Event('scroll'));
});