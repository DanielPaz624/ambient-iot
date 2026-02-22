/**
 * Ambient IoT Research Site - Chart.js Visualizations
 * Handles radar chart for technology comparison
 */

class ChartManager {
    constructor() {
        this.radarChart = null;
        this.data = null;
        this.init();
    }

    /**
     * Initialize the chart manager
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
     * Set up charts
     */
    async setup() {
        try {
            // Load comparison data
            await this.loadData();

            // Create radar chart
            this.createRadarChart();

            console.log('Chart Manager initialized successfully');
        } catch (error) {
            console.error('Failed to initialize Chart Manager:', error);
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
     * Create radar chart for technology comparison
     */
    createRadarChart() {
        const canvas = document.getElementById('radarChart');
        if (!canvas) {
            console.warn('Radar chart canvas not found');
            return;
        }

        const ctx = canvas.getContext('2d');

        // Prepare datasets
        const datasets = this.data.technologies.map(tech => ({
            label: tech.name,
            data: tech.radarScores,
            backgroundColor: this.hexToRgba(tech.color, 0.2),
            borderColor: tech.color,
            borderWidth: 2,
            pointBackgroundColor: tech.color,
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: tech.color,
            pointRadius: 4,
            pointHoverRadius: 6
        }));

        // Create chart
        this.radarChart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: this.data.dimensions,
                datasets: datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#cbd5e1',
                            padding: 15,
                            font: {
                                size: 12,
                                family: 'Inter, sans-serif'
                            },
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 41, 59, 0.95)',
                        titleColor: '#f1f5f9',
                        bodyColor: '#cbd5e1',
                        borderColor: '#334155',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                return `${context.dataset.label}: ${context.parsed.r}/100`;
                            }
                        }
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        min: 0,
                        ticks: {
                            stepSize: 20,
                            color: '#64748b',
                            backdropColor: 'transparent',
                            font: {
                                size: 11,
                                family: 'Inter, sans-serif'
                            }
                        },
                        grid: {
                            color: '#334155',
                            lineWidth: 1
                        },
                        angleLines: {
                            color: '#334155',
                            lineWidth: 1
                        },
                        pointLabels: {
                            color: '#f1f5f9',
                            font: {
                                size: 13,
                                weight: '600',
                                family: 'Inter, sans-serif'
                            },
                            padding: 10
                        }
                    }
                },
                interaction: {
                    mode: 'nearest',
                    intersect: false
                }
            }
        });
    }

    /**
     * Update radar chart with selected technologies
     * @param {Array} visibleTechIds - Array of technology IDs to display
     */
    updateRadarChart(visibleTechIds) {
        if (!this.radarChart || !this.data) return;

        // Filter technologies based on visible IDs
        const visibleTechs = this.data.technologies.filter(tech =>
            visibleTechIds.includes(tech.id)
        );

        // Update datasets
        this.radarChart.data.datasets = visibleTechs.map(tech => ({
            label: tech.name,
            data: tech.radarScores,
            backgroundColor: this.hexToRgba(tech.color, 0.2),
            borderColor: tech.color,
            borderWidth: 2,
            pointBackgroundColor: tech.color,
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: tech.color,
            pointRadius: 4,
            pointHoverRadius: 6
        }));

        // Animate update
        this.radarChart.update('active');
    }

    /**
     * Convert hex color to rgba
     * @param {string} hex - Hex color code
     * @param {number} alpha - Alpha value (0-1)
     * @returns {string} RGBA color string
     */
    hexToRgba(hex, alpha) {
        // Remove # if present
        hex = hex.replace('#', '');

        // Parse RGB values
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);

        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    /**
     * Destroy all charts (cleanup)
     */
    destroy() {
        if (this.radarChart) {
            this.radarChart.destroy();
            this.radarChart = null;
        }
    }
}

// Initialize chart manager and make it globally accessible
window.chartManager = new ChartManager();