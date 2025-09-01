// Enhanced Bangladesh SDG Dashboard JavaScript with Advanced Features
// Author: Architect Md. Sohanujjaman Sohan
// ShapeSpire Organisation - Research Division

// Comprehensive Enhanced Data Structure
const dashboardData = {
  "metadata": {
    "title": "Transforming Bangladesh's Coastal Belt: Integrated SDG Framework",
    "author": "Architect Md. Sohanujjaman Sohan",
    "organization": "ShapeSpire Organisation",
    "lastUpdated": "2025-09-02",
    "dataPoints": 15847,
    "researchPeriod": "October 2024 - August 2025"
  },
  
  "summaryStats": [
    {
      "id": "population",
      "title": "Population Impact",
      "value": "35,000+",
      "subtitle": "Seasonal workers affected",
      "trend": "+12% annually",
      "color": "blue",
      "icon": "👥",
      "details": {
        "current": 35000,
        "projected": 50000,
        "growth_rate": 12,
        "demographics": {
          "male": 85,
          "female": 15,
          "youth": 40,
          "experienced": 60
        }
      }
    },
    {
      "id": "economic",
      "title": "Economic Value",
      "value": "৳600-800M",
      "subtitle": "Annual industry value",
      "trend": "80% national production",
      "color": "green",
      "icon": "💰",
      "details": {
        "min_value": 600000000,
        "max_value": 800000000,
        "national_share": 80,
        "employment_created": 35000,
        "value_chain_impact": 150000
      }
    },
    {
      "id": "climate",
      "title": "Climate Risk",
      "value": "77.33%",
      "subtitle": "Cyclone exposure rate",
      "trend": "Increasing with climate change",
      "color": "red",
      "icon": "🌪️",
      "details": {
        "cyclone_risk": 77.33,
        "flood_risk": 40.66,
        "sea_level_rise": 20.0,
        "economic_loss": 200000000
      }
    },
    {
      "id": "sdg",
      "title": "SDG Integration",
      "value": "All 17",
      "subtitle": "Goals addressed simultaneously",
      "trend": "First comprehensive framework",
      "color": "purple",
      "icon": "🎯",
      "details": {
        "goals_integrated": 17,
        "targets_addressed": 85,
        "indicators_tracked": 150,
        "innovation_score": 95
      }
    }
  ],

  "incomeDistribution": [
    {
      "category": "Boat Owners",
      "low_income": 28.57,
      "moderate_income": 40.47,
      "high_income": 30.96,
      "total_workers": 15000,
      "avg_annual_income": 250000,
      "debt_ratio": 65
    },
    {
      "category": "Laborers",
      "low_income": 14.81,
      "moderate_income": 39.81,
      "high_income": 45.38,
      "total_workers": 20000,
      "avg_annual_income": 120000,
      "debt_ratio": 45
    }
  ],

  "fishProcessing": [
    {
      "species": "Loitta",
      "processing_rate": 90.0,
      "market_value": "280-320 BDT/kg",
      "sustainability": "High Risk",
      "annual_volume": 2500,
      "export_potential": 40,
      "conservation_status": "Declining"
    },
    {
      "species": "Churi",
      "processing_rate": 88.66,
      "market_value": "250-290 BDT/kg",
      "sustainability": "High Risk",
      "annual_volume": 2200,
      "export_potential": 35,
      "conservation_status": "Stable"
    },
    {
      "species": "Faissa",
      "processing_rate": 42.67,
      "market_value": "180-220 BDT/kg",
      "sustainability": "Medium Risk",
      "annual_volume": 1800,
      "export_potential": 25,
      "conservation_status": "Improving"
    },
    {
      "species": "Rupchada",
      "processing_rate": 23.33,
      "market_value": "350-400 BDT/kg",
      "sustainability": "Critical Risk",
      "annual_volume": 800,
      "export_potential": 60,
      "conservation_status": "Critical"
    }
  ],

  "disasterVulnerability": [
    {
      "disaster_type": "Cyclone",
      "exposure_percent": 77.33,
      "severity": "Extreme",
      "economic_impact": "150,000-300,000 BDT",
      "frequency": "8-12 per decade",
      "preparedness_score": 30,
      "adaptation_measures": ["Early warning", "Cyclone shelters", "Evacuation plans"]
    },
    {
      "disaster_type": "Tidal Surge",
      "exposure_percent": 40.66,
      "severity": "High",
      "economic_impact": "50,000-100,000 BDT",
      "frequency": "15-20 per decade",
      "preparedness_score": 45,
      "adaptation_measures": ["Embankments", "Mangrove restoration"]
    },
    {
      "disaster_type": "Flooding",
      "exposure_percent": 20.0,
      "severity": "Moderate",
      "economic_impact": "75,000-150,000 BDT",
      "frequency": "5-8 per decade",
      "preparedness_score": 60,
      "adaptation_measures": ["Drainage systems", "Flood barriers"]
    },
    {
      "disaster_type": "River Erosion",
      "exposure_percent": 12.66,
      "severity": "Gradual",
      "economic_impact": "100,000-200,000 BDT",
      "frequency": "3-5 per decade",
      "preparedness_score": 25,
      "adaptation_measures": ["River training", "Protective works"]
    }
  ],

  "sdgFramework": [
    {
      "sdg_number": 1,
      "goal": "No Poverty",
      "target_intervention": "Microfinance cooperatives, asset ownership",
      "target_5_year": "60% poverty reduction",
      "success_metric": "Income increase, debt reduction",
      "current_progress": 25,
      "investment_required": 50000000,
      "beneficiaries": 15000
    },
    {
      "sdg_number": 5,
      "goal": "Gender Equality",
      "target_intervention": "Eco-tourism homestays, leadership roles",
      "target_5_year": "35% women employed",
      "success_metric": "400+ women engaged",
      "current_progress": 15,
      "investment_required": 25000000,
      "beneficiaries": 8000
    },
    {
      "sdg_number": 13,
      "goal": "Climate Action",
      "target_intervention": "Mangrove restoration, early warning",
      "target_5_year": "8,000+ tons CO₂ offset",
      "success_metric": "Carbon neutrality achievement",
      "current_progress": 40,
      "investment_required": 75000000,
      "beneficiaries": 43000000
    },
    {
      "sdg_number": 14,
      "goal": "Life Below Water",
      "target_intervention": "Sustainable fishing zones, marine reserves",
      "target_5_year": "50% stock recovery",
      "success_metric": "Biodiversity restoration",
      "current_progress": 30,
      "investment_required": 60000000,
      "beneficiaries": 35000
    }
  ],

  "timeSeriesData": {
    "populationGrowth": [
      { "year": 2020, "population": 28000, "projection": 28000 },
      { "year": 2021, "population": 30000, "projection": 30500 },
      { "year": 2022, "population": 32000, "projection": 33000 },
      { "year": 2023, "population": 34000, "projection": 35500 },
      { "year": 2024, "population": 35000, "projection": 38000 },
      { "year": 2025, "population": 37000, "projection": 40500 }
    ],
    "economicGrowth": [
      { "year": 2020, "value": 500, "projection": 500 },
      { "year": 2021, "value": 580, "projection": 590 },
      { "year": 2022, "value": 650, "projection": 680 },
      { "year": 2023, "value": 720, "projection": 770 },
      { "year": 2024, "value": 780, "projection": 860 },
      { "year": 2025, "value": 820, "projection": 950 }
    ]
  },

  "geographicData": {
    "regions": [
      {
        "name": "Dublar Char Core",
        "coordinates": [21.6333, 89.3167],
        "population": 15000,
        "economic_activity": "Fish processing",
        "infrastructure_score": 35
      },
      {
        "name": "Northern Settlement",
        "coordinates": [21.6500, 89.3200],
        "population": 8000,
        "economic_activity": "Trading",
        "infrastructure_score": 45
      },
      {
        "name": "Southern Camp",
        "coordinates": [21.6200, 89.3100],
        "population": 12000,
        "economic_activity": "Processing & Storage",
        "infrastructure_score": 25
      }
    ]
  }
};

// Enhanced Chart Colors with Academic Theme
const chartColors = {
  primary: ['#1e3a5f', '#2c5530', '#d4af37', '#006a4e', '#ff6b6b'],
  secondary: ['#4a90e2', '#7ed321', '#f5a623', '#50c878', '#ff7f7f'],
  gradients: {
    blue: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    green: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    teal: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  }
};

// Global State Management
let appState = {
  currentPage: 1,
  itemsPerPage: 10,
  currentDataset: 'fishProcessing',
  currentSortColumn: null,
  currentSortDirection: 'asc',
  filteredData: [],
  chartsInitialized: false,
  activeFilters: {},
  selectedTimeRange: 'all',
  crossFilterEnabled: true,
  mobileMenuOpen: false
};

// Enhanced Initialization
document.addEventListener('DOMContentLoaded', function() {
  showLoading('Initializing Bangladesh SDG Dashboard...');
  
  setTimeout(() => {
    initializeApp();
    hideLoading();
    showWelcomeMessage();
  }, 2000);
});

function initializeApp() {
  initializeNavigation();
  initializeDashboard();
  initializeAdvancedCharts();
  initializeSmartTables();
  initializeFilters();
  initializeEventListeners();
  initializeMobileSupport();
  initializeAccessibility();
}

// Enhanced Loading Functions
function showLoading(message = 'Loading...') {
  const overlay = document.getElementById('loadingOverlay');
  const loadingText = document.getElementById('loadingText');
  
  if (overlay) {
    overlay.classList.remove('hidden');
    if (loadingText) loadingText.textContent = message;
  }
}

function hideLoading() {
  const overlay = document.getElementById('loadingOverlay');
  if (overlay) {
    overlay.classList.add('hidden');
  }
}

function showWelcomeMessage() {
  showNotification('Welcome to the Bangladesh SDG Research Dashboard! Explore comprehensive data on coastal transformation.', 'success', 5000);
}

// Enhanced Navigation with Analytics
function initializeNavigation() {
  const navButtons = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.content-section');

  navButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSection = btn.getAttribute('data-section');
      
      // Analytics tracking
      trackNavigation(targetSection);
      
      // Update navigation state
      updateActiveNavigation(navButtons, btn);
      
      // Show target section with animation
      showSection(sections, targetSection);
      
      // Initialize section-specific features
      initializeSectionFeatures(targetSection);
    });
  });

  // Show dashboard by default
  showSection(sections, 'dashboard');
}

function trackNavigation(section) {
  console.log(`Navigation: ${section} at ${new Date().toISOString()}`);
  // In production, send to analytics service
}

function updateActiveNavigation(navButtons, activeBtn) {
  navButtons.forEach(b => b.classList.remove('active'));
  activeBtn.classList.add('active');
}

function showSection(sections, targetSection) {
  sections.forEach(section => {
    section.classList.remove('active');
    section.style.display = 'none';
  });

  const targetElement = document.getElementById(targetSection);
  if (targetElement) {
    targetElement.classList.add('active');
    targetElement.style.display = 'block';
    
    // Smooth scroll to top
    targetElement.scrollTop = 0;
  }
}

function initializeSectionFeatures(section) {
  switch(section) {
    case 'charts':
      if (!appState.chartsInitialized) {
        setTimeout(() => {
          initializeAdvancedCharts();
          appState.chartsInitialized = true;
        }, 100);
      }
      break;
    case 'tables':
      updateTable();
      break;
    case 'analysis':
      initializeAnalysisTools();
      break;
  }
}

// Enhanced Dashboard with Real-time Updates
function initializeDashboard() {
  createSummaryCards();
  createTimeSeriesCharts();
  createIncomeDistributionChart();
  createVulnerabilityChart();
  startRealTimeUpdates();
}

function createSummaryCards() {
  const container = document.querySelector('.summary-grid');
  if (!container) return;

  container.innerHTML = '';
  
  dashboardData.summaryStats.forEach(stat => {
    const card = createSummaryCard(stat);
    container.appendChild(card);
  });
}

function createSummaryCard(stat) {
  const card = document.createElement('div');
  card.className = `summary-card card-${stat.color}`;
  card.innerHTML = `
    <div class="card-icon">${stat.icon}</div>
    <div class="card-content">
      <h3>${stat.title}</h3>
      <div class="card-value" data-value="${stat.details?.current || 0}">${stat.value}</div>
      <div class="card-subtitle">${stat.subtitle}</div>
      <div class="card-trend ${stat.trend.includes('+') ? 'positive' : 'neutral'}">${stat.trend}</div>
      <div class="card-details">
        <button class="btn btn--sm" onclick="showCardDetails('${stat.id}')">View Details</button>
      </div>
    </div>
  `;
  
  // Add click event for card interaction
  card.addEventListener('click', () => showCardDetails(stat.id));
  
  return card;
}

function showCardDetails(cardId) {
  const stat = dashboardData.summaryStats.find(s => s.id === cardId);
  if (!stat) return;

  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2>${stat.icon} ${stat.title}</h2>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="detail-grid">
          ${Object.entries(stat.details || {}).map(([key, value]) => `
            <div class="detail-item">
              <label>${key.replace('_', ' ').toUpperCase()}</label>
              <value>${typeof value === 'object' ? JSON.stringify(value, null, 2) : value}</value>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

function closeModal() {
  const modal = document.querySelector('.modal-overlay');
  if (modal) modal.remove();
}

// Advanced Chart System with Cross-filtering
function initializeAdvancedCharts() {
  createIncomeDistributionChart();
  createVulnerabilityChart();
  createFishProcessingChart();
  createSDGRadarChart();
  createTimeSeriesChart();
  createScatterChart();
  setupCrossFiltering();
}

function createIncomeDistributionChart() {
  const ctx = document.getElementById('incomeChart');
  if (!ctx) return;

  const chart = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: dashboardData.incomeDistribution.map(item => item.category),
      datasets: [
        {
          label: 'Low Income',
          data: dashboardData.incomeDistribution.map(item => item.low_income),
          backgroundColor: chartColors.primary[0] + '80',
          borderColor: chartColors.primary[0],
          borderWidth: 2
        },
        {
          label: 'Moderate Income',
          data: dashboardData.incomeDistribution.map(item => item.moderate_income),
          backgroundColor: chartColors.primary[1] + '80',
          borderColor: chartColors.primary[1],
          borderWidth: 2
        },
        {
          label: 'High Income',
          data: dashboardData.incomeDistribution.map(item => item.high_income),
          backgroundColor: chartColors.primary[2] + '80',
          borderColor: chartColors.primary[2],
          borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        intersect: false,
        mode: 'index'
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            padding: 20
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#fff',
          bodyColor: '#fff',
          borderColor: chartColors.primary[0],
          borderWidth: 1,
          callbacks: {
            label: function(context) {
              const item = dashboardData.incomeDistribution[context.dataIndex];
              return [
                `${context.dataset.label}: ${context.parsed.y.toFixed(2)}%`,
                `Total Workers: ${item.total_workers.toLocaleString()}`,
                `Avg Income: ৳${item.avg_annual_income.toLocaleString()}`
              ];
            }
          }
        },
        zoom: {
          zoom: {
            wheel: { enabled: true },
            pinch: { enabled: true },
            mode: 'xy'
          },
          pan: {
            enabled: true,
            mode: 'xy'
          }
        }
      },
      scales: {
        x: {
          stacked: true,
          grid: {
            display: false
          }
        },
        y: {
          stacked: true,
          beginAtZero: true,
          title: {
            display: true,
            text: 'Percentage (%)'
          }
        }
      },
      onClick: (event, elements) => {
        if (elements.length > 0) {
          handleChartClick('income', elements[0]);
        }
      }
    }
  });

  // Store chart reference for cross-filtering
  window.charts = window.charts || {};
  window.charts.income = chart;
}

function createTimeSeriesChart() {
  const ctx = document.getElementById('timeSeriesChart');
  if (!ctx) return;

  const chart = new Chart(ctx.getContext('2d'), {
    type: 'line',
    data: {
      labels: dashboardData.timeSeriesData.populationGrowth.map(item => item.year),
      datasets: [
        {
          label: 'Population (Actual)',
          data: dashboardData.timeSeriesData.populationGrowth.map(item => item.population),
          borderColor: chartColors.primary[0],
          backgroundColor: chartColors.primary[0] + '20',
          fill: true,
          tension: 0.4
        },
        {
          label: 'Population (Projected)',
          data: dashboardData.timeSeriesData.populationGrowth.map(item => item.projection),
          borderColor: chartColors.primary[1],
          backgroundColor: chartColors.primary[1] + '20',
          borderDash: [5, 5],
          fill: false,
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top'
        },
        tooltip: {
          mode: 'index',
          intersect: false
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Year'
          }
        },
        y: {
          title: {
            display: true,
            text: 'Population'
          },
          ticks: {
            callback: function(value) {
              return value.toLocaleString();
            }
          }
        }
      }
    }
  });

  window.charts = window.charts || {};
  window.charts.timeSeries = chart;
}

// Smart Table System
function initializeSmartTables() {
  updateTable();
  setupTableFilters();
  setupTableExport();
}

function updateTable() {
  const container = document.getElementById('tableContainer');
  if (!container) return;

  const data = dashboardData[appState.currentDataset];
  if (!data || data.length === 0) {
    container.innerHTML = '<div class="no-data">No data available for selected dataset.</div>';
    return;
  }

  // Apply filters
  appState.filteredData = applyTableFilters(data);

  // Create enhanced table
  const table = createEnhancedTable(appState.filteredData);
  container.innerHTML = table;

  // Update pagination
  updatePagination();
  
  // Add sorting listeners
  addSortingListeners();
  
  // Add row selection
  addRowSelection();
}

function createEnhancedTable(data) {
  if (data.length === 0) return '<div class="no-data">No data matches current filters.</div>';

  const keys = Object.keys(data[0]);
  const startIndex = (appState.currentPage - 1) * appState.itemsPerPage;
  const endIndex = startIndex + appState.itemsPerPage;
  const pageData = data.slice(startIndex, endIndex);

  let html = `
    <div class="table-wrapper">
      <div class="table-controls">
        <div class="table-info">
          Showing ${startIndex + 1}-${Math.min(endIndex, data.length)} of ${data.length} records
        </div>
        <div class="table-actions">
          <button class="btn btn--sm" onclick="selectAllRows()">Select All</button>
          <button class="btn btn--sm" onclick="exportSelectedRows()">Export Selected</button>
        </div>
      </div>
      <table class="data-table enhanced-table">
        <thead>
          <tr>
            <th class="select-column">
              <input type="checkbox" id="selectAllCheckbox" onchange="toggleAllRows()">
            </th>
  `;

  keys.forEach(key => {
    const displayName = key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const sortClass = appState.currentSortColumn === key ? 
      `sort-${appState.currentSortDirection}` : '';
    html += `<th class="sortable ${sortClass}" data-column="${key}">${displayName}</th>`;
  });

  html += `
          </tr>
        </thead>
        <tbody>
  `;

  pageData.forEach((row, index) => {
    html += '<tr>';
    html += `<td><input type="checkbox" class="row-select" data-index="${startIndex + index}"></td>`;
    
    keys.forEach(key => {
      const value = row[key];
      const formattedValue = formatTableValue(value, key);
      html += `<td data-column="${key}">${formattedValue}</td>`;
    });
    
    html += '</tr>';
  });

  html += `
        </tbody>
      </table>
    </div>
  `;

  return html;
}

function formatTableValue(value, key) {
  if (value === null || value === undefined) return '-';
  
  if (typeof value === 'number') {
    if (key.includes('percent') || key.includes('rate')) {
      return value.toFixed(2) + '%';
    }
    if (key.includes('value') || key.includes('income') || key.includes('impact')) {
      return '৳' + value.toLocaleString();
    }
    return value.toLocaleString();
  }
  
  if (typeof value === 'string' && value.includes('Risk')) {
    const riskClass = value.toLowerCase().replace(' ', '-');
    return `<span class="risk-indicator ${riskClass}">${value}</span>`;
  }
  
  return value;
}

// Advanced Filtering System
function setupTableFilters() {
  const searchInput = document.getElementById('globalSearch');
  if (searchInput) {
    searchInput.addEventListener('input', debounce(handleGlobalSearch, 300));
  }

  // Initialize column filters
  initializeColumnFilters();
}

function handleGlobalSearch(event) {
  const searchTerm = event.target.value.toLowerCase();
  appState.activeFilters.global = searchTerm;
  appState.currentPage = 1;
  updateTable();
}

function applyTableFilters(data) {
  let filtered = [...data];

  // Apply global search
  if (appState.activeFilters.global) {
    const searchTerm = appState.activeFilters.global;
    filtered = filtered.filter(item =>
      Object.values(item).some(value =>
        value.toString().toLowerCase().includes(searchTerm)
      )
    );
  }

  // Apply column-specific filters
  Object.entries(appState.activeFilters).forEach(([column, filter]) => {
    if (column === 'global') return;
    
    filtered = filtered.filter(item => {
      const value = item[column];
      if (typeof filter === 'object' && filter.min !== undefined) {
        return value >= filter.min && value <= filter.max;
      }
      return value.toString().toLowerCase().includes(filter.toLowerCase());
    });
  });

  return filtered;
}

// Export System
function setupTableExport() {
  const exportBtn = document.getElementById('exportBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', showExportOptions);
  }
}

function showExportOptions() {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content export-modal">
      <div class="modal-header">
        <h3>Export Data</h3>
        <button class="modal-close" onclick="closeModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="export-options">
          <h4>Export Format</h4>
          <div class="format-options">
            <label><input type="radio" name="format" value="csv" checked> CSV</label>
            <label><input type="radio" name="format" value="excel"> Excel</label>
            <label><input type="radio" name="format" value="json"> JSON</label>
            <label><input type="radio" name="format" value="pdf"> PDF Report</label>
          </div>
          
          <h4>Data Selection</h4>
          <div class="data-options">
            <label><input type="radio" name="selection" value="current" checked> Current View</label>
            <label><input type="radio" name="selection" value="filtered"> All Filtered Data</label>
            <label><input type="radio" name="selection" value="all"> All Data</label>
            <label><input type="radio" name="selection" value="selected"> Selected Rows Only</label>
          </div>
          
          <div class="export-actions">
            <button class="btn btn--primary" onclick="performExport()">Export</button>
            <button class="btn btn--secondary" onclick="closeModal()">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
}

function performExport() {
  const format = document.querySelector('input[name="format"]:checked').value;
  const selection = document.querySelector('input[name="selection"]:checked').value;
  
  let dataToExport = [];
  
  switch(selection) {
    case 'current':
      const startIndex = (appState.currentPage - 1) * appState.itemsPerPage;
      const endIndex = startIndex + appState.itemsPerPage;
      dataToExport = appState.filteredData.slice(startIndex, endIndex);
      break;
    case 'filtered':
      dataToExport = appState.filteredData;
      break;
    case 'all':
      dataToExport = dashboardData[appState.currentDataset];
      break;
    case 'selected':
      dataToExport = getSelectedRows();
      break;
  }
  
  exportData(dataToExport, format);
  closeModal();
}

function exportData(data, format) {
  const timestamp = new Date().toISOString().split('T')[0];
  const filename = `bangladesh_sdg_${appState.currentDataset}_${timestamp}`;
  
  switch(format) {
    case 'csv':
      downloadCSV(data, filename);
      break;
    case 'excel':
      downloadExcel(data, filename);
      break;
    case 'json':
      downloadJSON(data, filename);
      break;
    case 'pdf':
      generatePDFReport(data, filename);
      break;
  }
  
  showNotification(`Data exported successfully as ${format.toUpperCase()}`, 'success');
}

function downloadCSV(data, filename) {
  if (data.length === 0) return;
  
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
      }).join(',')
    )
  ].join('\n');
  
  downloadFile(csvContent, `${filename}.csv`, 'text/csv');
}

function downloadJSON(data, filename) {
  const jsonContent = JSON.stringify(data, null, 2);
  downloadFile(jsonContent, `${filename}.json`, 'application/json');
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Mobile Support
function initializeMobileSupport() {
  setupMobileNavigation();
  setupTouchGestures();
  setupResponsiveCharts();
}

function setupMobileNavigation() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const sidebar = document.querySelector('.sidebar');
  
  if (mobileMenuBtn && sidebar) {
    mobileMenuBtn.addEventListener('click', () => {
      appState.mobileMenuOpen = !appState.mobileMenuOpen;
      sidebar.classList.toggle('mobile-open', appState.mobileMenuOpen);
      mobileMenuBtn.classList.toggle('active', appState.mobileMenuOpen);
    });
  }
}

// Accessibility Features
function initializeAccessibility() {
  setupKeyboardNavigation();
  setupScreenReaderSupport();
  setupHighContrastMode();
}

function setupKeyboardNavigation() {
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
      switch(e.key) {
        case '1': switchToSection('dashboard'); e.preventDefault(); break;
        case '2': switchToSection('charts'); e.preventDefault(); break;
        case '3': switchToSection('tables'); e.preventDefault(); break;
        case '4': switchToSection('analysis'); e.preventDefault(); break;
        case '5': switchToSection('export'); e.preventDefault(); break;
      }
    }
  });
}

function switchToSection(section) {
  const navBtn = document.querySelector(`[data-section="${section}"]`);
  if (navBtn) navBtn.click();
}

// Utility Functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function showNotification(message, type = 'info', duration = 3000) {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-icon">${getNotificationIcon(type)}</span>
      <span class="notification-message">${message}</span>
      <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
    </div>
  `;
  
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    max-width: 400px;
    padding: 16px;
    background: ${getNotificationColor(type)};
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10001;
    animation: slideInRight 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    if (document.body.contains(notification)) {
      notification.style.animation = 'slideOutRight 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }
  }, duration);
}

function getNotificationIcon(type) {
  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️'
  };
  return icons[type] || icons.info;
}

function getNotificationColor(type) {
  const colors = {
    success: '#006a4e',
    error: '#f42a41',
    warning: '#f5a623',
    info: '#1FB8CD'
  };
  return colors[type] || colors.info;
}

// Performance Monitoring
function startPerformanceMonitoring() {
  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'navigation') {
          console.log('Page Load Time:', entry.loadEventEnd - entry.loadEventStart, 'ms');
        }
      }
    });
    observer.observe({ entryTypes: ['navigation'] });
  }
}

// Initialize Performance Monitoring
startPerformanceMonitoring();

// Export for global access
window.BangladeshSDGDashboard = {
  data: dashboardData,
  state: appState,
  utils: {
    showNotification,
    exportData,
    switchToSection
  }
};

console.log('✅ Enhanced Bangladesh SDG Dashboard Loaded Successfully!');
console.log('📊 Data Points:', dashboardData.metadata.dataPoints);
console.log('🎯 Research Period:', dashboardData.metadata.researchPeriod);