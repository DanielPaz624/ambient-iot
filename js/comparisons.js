/**
 * Ambient IoT Research Site - Comparison Table Interactivity
 * Handles column visibility toggles and synchronization with radar chart
 */

class ComparisonManager {
    constructor() {
        this.data = null;
        this.visibleTechnologies = new Set();
        this.init();
    }

    /**
     * Initialize the comparison manager
     */
    async init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            await this.setup();
        }
    }

    /**
     * Set up comparison features
     */
    async setup() {
        try {
            // Load comparison data
            await this.loadData();

            // Initialize all technologies as visible
            this.data.technologies.forEach(tech => {
                this.visibleTechnologies.add(tech.id);
            });

            // Set up toggle buttons
            this.setupToggleButtons();

            console.log('Comparison Manager initialized successfully');
        } catch (error) {
            console.error('Failed to initialize Comparison Manager:', error);
        }
    }

    /**
     * Load comparison data from JSON
     */
    async loadData() {
        try {
            const response = await fetch('data/comparison-data.json');
            if (!response.ok) {
                throw new Error('Failed to load comparison data');
            }
            this.data = await response.json();
        } catch (error) {
            console.error('Error loading comparison data:', error);
            throw error;
        }
    }

    /**
     * Set up technology toggle buttons
     */
    setupToggleButtons() {
        const toggleButtons = document.querySelectorAll('.tech-toggle');

        toggleButtons.forEach(button => {
            button.addEventListener('click', () => {
                const techId = button.dataset.tech;

                // Toggle visibility
                if (this.visibleTechnologies.has(techId)) {
                    // Only allow hiding if at least 2 technologies will remain visible
                    if (this.visibleTechnologies.size > 2) {
                        this.visibleTechnologies.delete(techId);
                        button.classList.remove('active');
                        this.hideColumn(techId);
                    } else {
                        // Show a subtle indication that at least 2 must remain
                        button.style.animation = 'shake 0.5s';
                        setTimeout(() => {
                            button.style.animation = '';
                        }, 500);
                    }
                } else {
                    this.visibleTechnologies.add(techId);
                    button.classList.add('active');
                    this.showColumn(techId);
                }

                // Update radar chart
                this.updateRadarChart();
            });
        });
    }

    /**
     * Hide a table column by technology ID
     */
    hideColumn(techId) {
        const columns = document.querySelectorAll(`[data-column="${techId}"]`);
        columns.forEach(col => {
            col.style.display = 'none';
        });
    }

    /**
     * Show a table column by technology ID
     */
    showColumn(techId) {
        const columns = document.querySelectorAll(`[data-column="${techId}"]`);
        columns.forEach(col => {
            col.style.display = '';
        });
    }

    /**
     * Update radar chart based on visible technologies
     */
    updateRadarChart() {
        // Check if chart manager exists
        if (window.chartManager && typeof window.chartManager.updateRadarChart === 'function') {
            const visibleTechs = Array.from(this.visibleTechnologies);
            window.chartManager.updateRadarChart(visibleTechs);
        }
    }

    /**
     * Get visible technologies data
     */
    getVisibleTechnologies() {
        if (!this.data) return [];

        return this.data.technologies.filter(tech =>
            this.visibleTechnologies.has(tech.id)
        );
    }
}

// Initialize comparison manager
const comparisonManager = new ComparisonManager();

// Add shake animation to CSS if not already present
if (!document.querySelector('style[data-shake-animation]')) {
    const style = document.createElement('style');
    style.setAttribute('data-shake-animation', 'true');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
}