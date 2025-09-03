    // Mobile menu toggle functionality
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        const menuOpenIcon = document.getElementById('menu-open');
        const menuCloseIcon = document.getElementById('menu-close');
        let isMenuOpen = false;

        function toggleMobileMenu() {
            isMenuOpen = !isMenuOpen;
            
            if (isMenuOpen) {
                mobileMenu.classList.remove('hidden');
                menuOpenIcon.classList.add('hidden', 'rotate-180');
                menuCloseIcon.classList.remove('hidden');
                menuCloseIcon.classList.add('rotate-180');
                
                // Add animation class
                mobileMenu.classList.add('mobile-menu-enter');
                requestAnimationFrame(() => {
                    mobileMenu.classList.add('mobile-menu-enter-active');
                });
                
                // Prevent body scroll when menu is open
                document.body.style.overflow = 'hidden';
            } else {
                menuOpenIcon.classList.remove('hidden', 'rotate-180');
                menuCloseIcon.classList.add('hidden');
                menuCloseIcon.classList.remove('rotate-180');
                
                // Add exit animation
                mobileMenu.classList.add('mobile-menu-exit-active');
                
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('mobile-menu-enter', 'mobile-menu-enter-active', 'mobile-menu-exit-active');
                    document.body.style.overflow = 'auto';
                }, 300);
            }
        }

        mobileMenuButton.addEventListener('click', toggleMobileMenu);

        // Close mobile menu when clicking on links
        const mobileLinks = document.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (isMenuOpen) {
                    toggleMobileMenu();
                }
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (isMenuOpen && !mobileMenu.contains(e.target) && !mobileMenuButton.contains(e.target)) {
                toggleMobileMenu();
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768 && isMenuOpen) {
                toggleMobileMenu();
            }
        });

        // Add active state to navigation links based on current page
        function setActiveNavLink() {
            const currentPath = window.location.pathname;
            const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
            
            navLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href === currentPath || (currentPath === '/' && href === '/index.html')) {
                    link.classList.add('text-teal-600', 'bg-teal-50');
                    link.classList.remove('text-gray-700');
                }
            });
        }

        // Initialize active nav link on page load
        document.addEventListener('DOMContentLoaded', setActiveNavLink);

        // Add smooth scrolling behavior for in-page navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add navbar background opacity on scroll
        let lastScrollTop = 0;
        const navbar = document.querySelector('nav');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scrolling down
                navbar.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up or at top
                navbar.style.transform = 'translateY(0)';
            }
            
            // Adjust background opacity
            const opacity = Math.min(scrollTop / 100, 1);
            navbar.style.background = `rgba(255, 255, 255, ${0.95 + (opacity * 0.05)})`;
            
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        }, false);

        // Add loading states and error handling for navigation links
        document.querySelectorAll('a[href]').forEach(link => {
            if (!link.getAttribute('href').startsWith('#') && !link.getAttribute('href').startsWith('mailto:') && !link.getAttribute('href').startsWith('tel:')) {
                link.addEventListener('click', function(e) {
                    // Add loading state
                    this.style.opacity = '0.7';
                    this.style.pointerEvents = 'none';
                    
                    // Reset after a short delay (in case navigation fails)
                    setTimeout(() => {
                        this.style.opacity = '1';
                        this.style.pointerEvents = 'auto';
                    }, 3000);
                });
            }
        });