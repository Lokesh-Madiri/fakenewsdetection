// Charts JavaScript

let distributionChart = null;
let timeSeriesChart = null;

document.addEventListener('DOMContentLoaded', function() {
    // Listen for section changes to initialize charts
    window.addEventListener('hashchange', function() {
        if (window.location.hash === '#statistics') {
            setTimeout(() => {
                initCharts();
            }, 300);
        }
    });
});

function initCharts() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;
    
    // Get analysis history
    const history = JSON.parse(localStorage.getItem(`analysisHistory_${currentUser.id}`) || '[]');
    
    // Calculate distribution data
    const realCount = history.filter(h => h.label === 'REAL').length;
    const fakeCount = history.filter(h => h.label === 'FAKE').length;
    
    // Create distribution chart
    createDistributionChart(realCount, fakeCount);
    
    // Create time series chart
    createTimeSeriesChart(history);
}

function createDistributionChart(realCount, fakeCount) {
    const ctx = document.getElementById('distributionChart');
    if (!ctx) return;
    
    // Destroy existing chart
    if (distributionChart) {
        distributionChart.destroy();
    }
    
    distributionChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Real News', 'Fake News'],
            datasets: [{
                data: [realCount, fakeCount],
                backgroundColor: [
                    '#27ae60',
                    '#e74c3c'
                ],
                borderColor: [
                    '#1e8449',
                    '#c0392b'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 14,
                            family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function createTimeSeriesChart(history) {
    const ctx = document.getElementById('timeSeriesChart');
    if (!ctx) return;
    
    // Destroy existing chart
    if (timeSeriesChart) {
        timeSeriesChart.destroy();
    }
    
    // Group by date (last 7 days)
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        last7Days.push(d.toISOString().split('T')[0]);
    }
    
    const realData = [];
    const fakeData = [];
    
    last7Days.forEach(date => {
        const dayAnalyses = history.filter(h => h.date.startsWith(date));
        realData.push(dayAnalyses.filter(h => h.label === 'REAL').length);
        fakeData.push(dayAnalyses.filter(h => h.label === 'FAKE').length);
    });
    
    timeSeriesChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: last7Days.map(date => {
                const d = new Date(date);
                return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
            }),
            datasets: [
                {
                    label: 'Real News',
                    data: realData,
                    backgroundColor: '#27ae60',
                    borderColor: '#1e8449',
                    borderWidth: 1
                },
                {
                    label: 'Fake News',
                    data: fakeData,
                    backgroundColor: '#e74c3c',
                    borderColor: '#c0392b',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                x: {
                    stacked: true,
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 12
                        }
                    }
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1,
                        font: {
                            size: 12
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 14,
                            family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
                        }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            }
        }
    });
}

// Update charts when data changes
window.addEventListener('statsUpdated', function() {
    if (document.getElementById('statisticsSection').classList.contains('active')) {
        setTimeout(() => {
            initCharts();
        }, 300);
    }
});
