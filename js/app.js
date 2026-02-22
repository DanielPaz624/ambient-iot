/**
 * Ambient IoT Research Site - Main Application
 * Handles navigation, scroll animations, and progressive disclosure
 */

class AmbientIoTApp {
    constructor() {
        this.scrollObserver = null;
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    /**
     * Set up all application features
     */
    setup() {
        this.setupSmoothScroll();
        this.setupScrollAnimations();
        this.setupProgressiveDisclosure();
        this.setupActiveNavigation();
        this.setupPhyTabs();

        console.log('Ambient IoT App initialized successfully');
    }

    /**
     * Smooth scroll navigation for anchor links
     */
    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');

                // Skip if it's just '#'
                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    // Offset for fixed navigation
                    const navHeight = 80;
                    const targetPosition = targetElement.offsetTop - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * Intersection Observer for scroll-triggered animations
     */
    setupScrollAnimations() {
        // Options for Intersection Observer
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        // Create observer
        this.scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Optionally unobserve after animation (performance optimization)
                    // this.scrollObserver.unobserve(entry.target);
                }
            });
        }, options);

        // Observe all elements with animate-on-scroll class
        document.querySelectorAll('.animate-on-scroll').forEach(element => {
            this.scrollObserver.observe(element);
        });
    }

    /**
     * Progressive disclosure for expandable content sections
     */
    setupProgressiveDisclosure() {
        document.querySelectorAll('.read-more-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const section = e.target.closest('.content-block');
                if (!section) return;

                const expandableContent = section.querySelector('.expandable-content');
                if (!expandableContent) return;

                // Toggle expanded class
                const isExpanded = expandableContent.classList.contains('expanded');

                if (isExpanded) {
                    expandableContent.classList.remove('expanded');
                    expandableContent.classList.add('collapsed');
                    button.textContent = 'Read More';
                } else {
                    expandableContent.classList.remove('collapsed');
                    expandableContent.classList.add('expanded');
                    button.textContent = 'Read Less';
                }
            });
        });
    }

    /**
     * Active navigation highlighting on scroll
     */
    setupActiveNavigation() {
        const navLinks = document.querySelectorAll('.nav-links a');
        const sections = document.querySelectorAll('.content-section');

        if (sections.length === 0 || navLinks.length === 0) return;

        // Create an observer for section visibility
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;

                    // Remove active class from all links
                    navLinks.forEach(link => link.classList.remove('active'));

                    // Add active class to corresponding link
                    const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '-100px 0px -50% 0px'
        });

        // Observe all sections
        sections.forEach(section => {
            navObserver.observe(section);
        });
    }

    /**
     * PHY Layer tabs functionality
     */
    setupPhyTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        if (tabButtons.length === 0) return;

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.dataset.tab;

                // Remove active class from all buttons
                tabButtons.forEach(btn => btn.classList.remove('active'));

                // Add active class to clicked button
                button.classList.add('active');

                // Hide all tab contents
                tabContents.forEach(content => content.classList.remove('active'));

                // Show target tab content
                const targetContent = document.querySelector(`.tab-content[data-tab="${targetTab}"]`);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }
}

// Initialize app when script loads
const app = new AmbientIoTApp();