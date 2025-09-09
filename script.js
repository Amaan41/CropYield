// Crop Yield Forecasting Application JavaScript

// Sample county data for each state (simplified for prototype)
const stateCounties = {
    'alabama': ['Autauga', 'Baldwin', 'Barbour', 'Bibb', 'Blount', 'Bullock', 'Butler', 'Calhoun', 'Chambers', 'Cherokee'],
    'california': ['Alameda', 'Alpine', 'Amador', 'Butte', 'Calaveras', 'Colusa', 'Contra Costa', 'Del Norte', 'El Dorado', 'Fresno'],
    'texas': ['Anderson', 'Andrews', 'Angelina', 'Aransas', 'Archer', 'Armstrong', 'Atascosa', 'Austin', 'Bailey', 'Bandera'],
    'iowa': ['Adair', 'Adams', 'Allamakee', 'Appanoose', 'Audubon', 'Benton', 'Black Hawk', 'Boone', 'Bremer', 'Buchanan'],
    'illinois': ['Adams', 'Alexander', 'Bond', 'Boone', 'Brown', 'Bureau', 'Calhoun', 'Carroll', 'Cass', 'Champaign'],
    'nebraska': ['Adams', 'Antelope', 'Arthur', 'Banner', 'Blaine', 'Boone', 'Box Butte', 'Boyd', 'Brown', 'Buffalo'],
    'kansas': ['Allen', 'Anderson', 'Atchison', 'Barber', 'Barton', 'Bourbon', 'Brown', 'Butler', 'Chase', 'Chautauqua']
};

// Add default counties for other states
const defaultCounties = ['Washington', 'Adams', 'Jefferson', 'Madison', 'Monroe', 'Jackson', 'Lincoln', 'Franklin', 'Clay', 'Union'];

// Historical crop yield data (sample data for prototype)
const historicalYields = {
    corn: [120, 125, 118, 135, 142, 138, 145, 152, 148, 155, 162, 158, 165, 172, 168, 175, 182, 178, 185, 192, 188, 195],
    soybean: [42, 45, 41, 48, 52, 49, 54, 58, 55, 61, 65, 62, 67, 71, 68, 74, 78, 75, 81, 85, 82, 88],
    rice: [6800, 7100, 6900, 7300, 7600, 7400, 7700, 8000, 7800, 8100, 8400, 8200, 8500, 8800, 8600, 8900, 9200, 9000, 9300, 9600, 9400, 9700],
    wheat: [45, 48, 44, 52, 55, 53, 58, 62, 59, 65, 69, 66, 72, 76, 73, 79, 83, 80, 86, 90, 87, 93],
    cotton: [820, 850, 810, 880, 920, 890, 940, 980, 950, 1020, 1060, 1030, 1100, 1140, 1110, 1180, 1220, 1190, 1260, 1300, 1270, 1340]
};

// Current agricultural metrics (sample data)
const currentMetrics = {
    ndvi: 0.72,
    rainfall: 850,
    temperature: 24,
    soilMoisture: 68
};

// DOM Elements
const locationForm = document.getElementById('locationForm');
const stateSelect = document.getElementById('state');
const countySelect = document.getElementById('county');
const dashboard = document.getElementById('dashboard');
const container = document.querySelector('.container');
const backBtn = document.getElementById('backBtn');
const selectedLocationSpan = document.getElementById('selectedLocation');
const cropButtons = document.querySelectorAll('.crop-btn');
const yieldForecastSection = document.getElementById('yieldForecast');

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    populateCounties(); // Initialize with empty state
    updateMetricsDisplay();
});

function setupEventListeners() {
    // State selection change
    stateSelect.addEventListener('change', populateCounties);
    
    // Form submission
    locationForm.addEventListener('submit', handleFormSubmit);
    
    // Back button
    backBtn.addEventListener('click', showLandingPage);
    
    // Crop selection buttons
    cropButtons.forEach(btn => {
        btn.addEventListener('click', handleCropSelection);
    });
}

function populateCounties() {
    const selectedState = stateSelect.value;
    countySelect.innerHTML = '<option value="">Select a county</option>';
    
    if (selectedState) {
        const counties = stateCounties[selectedState] || defaultCounties;
        counties.forEach(county => {
            const option = document.createElement('option');
            option.value = county.toLowerCase();
            option.textContent = county;
            countySelect.appendChild(option);
        });
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const state = stateSelect.value;
    const county = countySelect.value;
    
    if (state && county) {
        const stateName = stateSelect.options[stateSelect.selectedIndex].text;
        const countyName = countySelect.options[countySelect.selectedIndex].text;
        
        selectedLocationSpan.textContent = `${countyName} County, ${stateName}`;
        showDashboard();
        
        // Generate random metrics for different locations
        generateLocationMetrics();
    }
}

function generateLocationMetrics() {
    // Generate realistic agricultural metrics based on location
    currentMetrics.ndvi = (Math.random() * 0.6 + 0.3).toFixed(2); // 0.3 to 0.9
    currentMetrics.rainfall = Math.floor(Math.random() * 800 + 400); // 400-1200mm
    currentMetrics.temperature = Math.floor(Math.random() * 20 + 15); // 15-35°C
    currentMetrics.soilMoisture = Math.floor(Math.random() * 40 + 30); // 30-70%
    
    updateMetricsDisplay();
}

function updateMetricsDisplay() {
    // Update NDVI
    const ndviValue = document.getElementById('ndviValue');
    const ndviStatus = document.getElementById('ndviStatus');
    ndviValue.textContent = currentMetrics.ndvi;
    
    if (currentMetrics.ndvi > 0.65) {
        ndviStatus.textContent = 'Healthy Vegetation';
        ndviStatus.className = 'metric-status healthy';
    } else if (currentMetrics.ndvi >= 0.25) {
        ndviStatus.textContent = 'Moderate Vegetation';
        ndviStatus.className = 'metric-status moderate';
    } else {
        ndviStatus.textContent = 'Dry Vegetation';
        ndviStatus.className = 'metric-status dry';
    }
    
    // Update Rainfall
    const rainfallValue = document.getElementById('rainfallValue');
    const rainfallStatus = document.getElementById('rainfallStatus');
    rainfallValue.textContent = `${currentMetrics.rainfall} mm`;
    
    if (currentMetrics.rainfall < 500) {
        rainfallStatus.textContent = 'Scanty';
        rainfallStatus.className = 'metric-status scanty';
    } else if (currentMetrics.rainfall <= 800) {
        rainfallStatus.textContent = 'Moderate';
        rainfallStatus.className = 'metric-status moderate';
    } else {
        rainfallStatus.textContent = 'Plenty';
        rainfallStatus.className = 'metric-status plenty';
    }
    
    // Update Temperature
    const temperatureValue = document.getElementById('temperatureValue');
    const temperatureStatus = document.getElementById('temperatureStatus');
    temperatureValue.textContent = `${currentMetrics.temperature}°C`;
    temperatureStatus.textContent = 'Optimal';
    temperatureStatus.className = 'metric-status';
    
    // Update Soil Moisture
    const soilMoistureValue = document.getElementById('soilMoistureValue');
    const soilMoistureStatus = document.getElementById('soilMoistureStatus');
    soilMoistureValue.textContent = `${currentMetrics.soilMoisture}%`;
    soilMoistureStatus.textContent = currentMetrics.soilMoisture > 50 ? 'Good' : 'Moderate';
    soilMoistureStatus.className = 'metric-status';
}

function showDashboard() {
    container.style.display = 'none';
    dashboard.classList.remove('hidden');
    
    // Reset crop selection
    cropButtons.forEach(btn => btn.classList.remove('active'));
    yieldForecastSection.classList.add('hidden');
}

function showLandingPage() {
    container.style.display = 'flex';
    dashboard.classList.add('hidden');
}

function handleCropSelection(e) {
    const cropType = e.currentTarget.getAttribute('data-crop');
    
    // Update active button
    cropButtons.forEach(btn => btn.classList.remove('active'));
    e.currentTarget.classList.add('active');
    
    // Show yield forecast
    showYieldForecast(cropType);
}

function showYieldForecast(cropType) {
    const selectedCrop = document.getElementById('selectedCrop');
    const forecastValue = document.getElementById('forecastValue');
    const forecastStatus = document.getElementById('forecastStatus');
    
    // Update crop name in the heading
    const cropNames = {
        corn: 'Corn',
        soybean: 'Soybean', 
        rice: 'Rice',
        wheat: 'Wheat',
        cotton: 'Cotton'
    };
    
    // Keep the gradient heading but update the crop type info in the forecast value
    selectedCrop.innerHTML = `<span class="ai-powered">AI powered</span> <span class="yield-text">${cropNames[cropType]} Yield Forecasting</span>`;
    
    // Get historical data and calculate forecast
    const historicalData = historicalYields[cropType];
    const currentYearForecast = Math.floor(historicalData[historicalData.length - 1] * (0.95 + Math.random() * 0.1));
    
    // All units are lbs/acre
    forecastValue.textContent = `${currentYearForecast} lbs/acre`;
    
    // Determine forecast status
    const avgYield = historicalData.reduce((sum, yield) => sum + yield, 0) / historicalData.length;
    if (currentYearForecast > avgYield * 1.1) {
        forecastStatus.textContent = 'Abundant yield forecasted';
        forecastStatus.style.color = 'var(--accent-green)';
    } else if (currentYearForecast > avgYield * 0.9) {
        forecastStatus.textContent = 'Moderate yield predicted';
        forecastStatus.style.color = 'var(--accent-yellow)';
    } else {
        forecastStatus.textContent = 'Below average yield expected';
        forecastStatus.style.color = 'var(--accent-orange)';
    }
    
    // Show the forecast section
    yieldForecastSection.classList.remove('hidden');
    
    // Draw the chart
    drawYieldChart(cropType, currentYearForecast);
}

function drawYieldChart(cropType, forecast) {
    const canvas = document.getElementById('yieldChart');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = 800;
    canvas.height = 400;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Get data
    const historicalData = historicalYields[cropType];
    const years = [];
    for (let i = 2003; i <= 2024; i++) {
        years.push(i);
    }
    years.push(2025); // Forecast year
    
    const allData = [...historicalData, forecast];
    
    // Chart dimensions
    const chartPadding = 80;
    const chartWidth = canvas.width - (chartPadding * 2);
    const chartHeight = canvas.height - (chartPadding * 2);
    
    // Find min and max values
    const minValue = Math.min(...allData) * 0.9;
    const maxValue = Math.max(...allData) * 1.1;
    
    // Set styles
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 2;
    ctx.font = '12px Inter';
    
    // Draw bars with improved design
    const barWidth = Math.max(chartWidth / allData.length * 0.8, 15);
    const barSpacing = chartWidth / allData.length;
    
    allData.forEach((value, index) => {
        const barHeight = ((value - minValue) / (maxValue - minValue)) * chartHeight;
        const x = chartPadding + (index * barSpacing) + (barSpacing - barWidth) / 2;
        const y = chartPadding + chartHeight - barHeight;
        
        // Create gradient for bars
        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        
        if (index === allData.length - 1) {
            // Forecast bar - yellow gradient
            gradient.addColorStop(0, '#fbbf24');
            gradient.addColorStop(1, '#f59e0b');
        } else {
            // Historical bars - green gradient
            gradient.addColorStop(0, '#4ade80');
            gradient.addColorStop(1, '#22c55e');
        }
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);
        
        // Add subtle border
        ctx.strokeStyle = index === allData.length - 1 ? '#d97706' : '#16a34a';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, barWidth, barHeight);
        
        // Draw year labels with better spacing
        ctx.fillStyle = '#cbd5e1';
        ctx.textAlign = 'center';
        ctx.font = '11px Inter';
        const year = years[index];
        if (index % 2 === 0 || index === allData.length - 1) {
            ctx.fillText(year, x + barWidth / 2, canvas.height - 15);
        }
        
        // Draw value labels on top of bars with better visibility
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 10px Inter';
        if (barHeight > 20) { // Only show if bar is tall enough
            ctx.fillText(Math.round(value), x + barWidth / 2, y - 8);
        }
    });
    
    // Draw Y-axis labels and grid lines
    ctx.fillStyle = '#475569';
    ctx.textAlign = 'right';
    ctx.font = '11px Inter';
    for (let i = 0; i <= 5; i++) {
        const value = minValue + (maxValue - minValue) * (i / 5);
        const y = chartPadding + chartHeight - (i / 5) * chartHeight;
        
        // Draw grid line
        ctx.strokeStyle = '#374151';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(chartPadding, y);
        ctx.lineTo(chartPadding + chartWidth, y);
        ctx.stroke();
        
        // Draw Y-axis label
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(Math.round(value), chartPadding - 15, y + 4);
    }
    
    // Draw title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('Historical Yield Trends (lbs/acre)', canvas.width / 2, 30);
    
    // Draw "Forecasted" label for 2025
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 12px Inter';
    ctx.textAlign = 'center';
    const forecastX = chartPadding + ((allData.length - 1) * barSpacing) + (barSpacing - barWidth) / 2 + barWidth / 2;
    ctx.fillText('Forecasted', forecastX, canvas.height - 30);
    
    // Draw axes
    ctx.strokeStyle = '#4b5563';
    ctx.lineWidth = 2;
    ctx.beginPath();
    // Y-axis
    ctx.moveTo(chartPadding, chartPadding);
    ctx.lineTo(chartPadding, chartPadding + chartHeight);
    // X-axis
    ctx.moveTo(chartPadding, chartPadding + chartHeight);
    ctx.lineTo(chartPadding + chartWidth, chartPadding + chartHeight);
    ctx.stroke();
}

// Initialize county dropdown on page load
populateCounties();