/**
 * StudentGuard Chart.js Helper Functions
 */

// Default Color Palette
const defaultPalette = [
  '#4e73df',
  '#1cc88a',
  '#36b9cc',
  '#f6c23e',
  '#e74a3b',
  '#858796',
  '#5a5c69',
  '#2e59d9',
  '#17a673',
  '#2c9faf'
];

// Set Chart.js defaults
if (typeof Chart !== 'undefined') {
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.font.size = 13;
  Chart.defaults.color = '#5a5c69';
  Chart.defaults.plugins.legend.position = 'bottom';
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.padding = 16;
  Chart.defaults.plugins.tooltip.backgroundColor = '#1a1f36';
  Chart.defaults.plugins.tooltip.titleColor = '#ffffff';
  Chart.defaults.plugins.tooltip.bodyColor = '#ffffff';
  Chart.defaults.plugins.tooltip.padding = 10;
  Chart.defaults.plugins.tooltip.cornerRadius = 6;
}

/**
 * Destroy existing chart instance on canvas if present
 * @param {string|HTMLCanvasElement} canvasId
 * @returns {HTMLCanvasElement|null}
 */
function getCanvasAndDestroyExisting(canvasId) {
  const canvas = typeof canvasId === 'string' ? document.getElementById(canvasId) : canvasId;
  if (!canvas) {
    console.warn(`Canvas with id "${canvasId}" not found.`);
    return null;
  }
  const existingChart = Chart.getChart(canvas);
  if (existingChart) {
    existingChart.destroy();
  }
  return canvas;
}

/**
 * Create a stylized Bar Chart
 * @param {string} canvasId
 * @param {Array<string>} labels
 * @param {Array<number>} data
 * @param {string} label
 * @param {string} color
 * @returns {Chart|null}
 */
function createBarChart(canvasId, labels, data, label = 'Count', color = '#4e73df') {
  const canvas = getCanvasAndDestroyExisting(canvasId);
  if (!canvas) return null;

  return new Chart(canvas, {
    type: 'bar',
    data: {
      labels: labels || [],
      datasets: [{
        label: label,
        data: data || [],
        backgroundColor: color,
        hoverBackgroundColor: color,
        borderRadius: 6,
        maxBarThickness: 45
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: Boolean(label)
        },
        tooltip: {
          displayColors: false
        }
      },
      scales: {
        x: {
          grid: {
            display: false,
            drawBorder: false
          },
          ticks: {
            maxRotation: 45,
            minRotation: 0
          }
        },
        y: {
          beginAtZero: true,
          grid: {
            color: '#eaecf4',
            drawBorder: false
          },
          ticks: {
            precision: 0
          }
        }
      }
    }
  });
}

/**
 * Create a stylized Doughnut Chart
 * @param {string} canvasId
 * @param {Array<string>} labels
 * @param {Array<number>} data
 * @param {Array<string>} colors
 * @returns {Chart|null}
 */
function createDoughnutChart(canvasId, labels, data, colors = defaultPalette) {
  const canvas = getCanvasAndDestroyExisting(canvasId);
  if (!canvas) return null;

  return new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: labels || [],
      datasets: [{
        data: data || [],
        backgroundColor: colors,
        hoverOffset: 4,
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 16
          }
        }
      }
    }
  });
}

/**
 * Create a stylized Line Chart
 * @param {string} canvasId
 * @param {Array<string>} labels
 * @param {Array<number>} data
 * @param {string} label
 * @param {string} color
 * @returns {Chart|null}
 */
function createLineChart(canvasId, labels, data, label = 'Trend', color = '#4e73df') {
  const canvas = getCanvasAndDestroyExisting(canvasId);
  if (!canvas) return null;

  return new Chart(canvas, {
    type: 'line',
    data: {
      labels: labels || [],
      datasets: [{
        label: label,
        data: data || [],
        borderColor: color,
        backgroundColor: 'rgba(78, 115, 223, 0.08)',
        fill: true,
        tension: 0.35,
        pointBackgroundColor: color,
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: Boolean(label)
        }
      },
      scales: {
        x: {
          grid: {
            display: false,
            drawBorder: false
          }
        },
        y: {
          beginAtZero: true,
          grid: {
            color: '#eaecf4',
            drawBorder: false
          }
        }
      }
    }
  });
}

/**
 * Create a stylized Multi-Bar Chart
 * @param {string} canvasId
 * @param {Array<string>} labels
 * @param {Array<Object>} datasets
 * @returns {Chart|null}
 */
function createMultiBarChart(canvasId, labels, datasets) {
  const canvas = getCanvasAndDestroyExisting(canvasId);
  if (!canvas) return null;

  const styledDatasets = (datasets || []).map((ds, idx) => ({
    label: ds.label || `Dataset ${idx + 1}`,
    data: ds.data || [],
    backgroundColor: ds.backgroundColor || defaultPalette[idx % defaultPalette.length],
    borderRadius: 6,
    maxBarThickness: 35
  }));

  return new Chart(canvas, {
    type: 'bar',
    data: {
      labels: labels || [],
      datasets: styledDatasets
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      },
      scales: {
        x: {
          grid: {
            display: false,
            drawBorder: false
          }
        },
        y: {
          beginAtZero: true,
          grid: {
            color: '#eaecf4',
            drawBorder: false
          },
          ticks: {
            precision: 0
          }
        }
      }
    }
  });
}

/**
 * Create a stylized Pie Chart
 * @param {string} canvasId
 * @param {Array<string>} labels
 * @param {Array<number>} data
 * @param {Array<string>} colors
 * @returns {Chart|null}
 */
function createPieChart(canvasId, labels, data, colors = defaultPalette) {
  const canvas = getCanvasAndDestroyExisting(canvasId);
  if (!canvas) return null;

  return new Chart(canvas, {
    type: 'pie',
    data: {
      labels: labels || [],
      datasets: [{
        data: data || [],
        backgroundColor: colors,
        borderWidth: 2,
        borderColor: '#ffffff',
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
}
