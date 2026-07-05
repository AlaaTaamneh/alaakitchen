// Area Data
const areas = [
    {
        id: 'makkah',
        name: 'Makkah',
        type: 'City Sector',
        icon: 'fa-city',
        density: 65,
        temperature: 38,
        activeUnits: 42,
        status: 'normal'
    },
    {
        id: 'makkah-haram',
        name: 'Makkah Haram',
        type: 'Holy Site',
        icon: 'fa-kaaba',
        density: 92,
        temperature: 36,
        activeUnits: 125,
        status: 'critical'
    },
    {
        id: 'mashaer',
        name: 'Mashaer',
        type: 'Transit Zone',
        icon: 'fa-route',
        density: 45,
        temperature: 40,
        activeUnits: 18,
        status: 'normal'
    },
    {
        id: 'mina',
        name: 'Mina',
        type: 'Tent City',
        icon: 'fa-campground',
        density: 85,
        temperature: 39,
        activeUnits: 86,
        status: 'warning'
    },
    {
        id: 'arafat',
        name: 'Arafat',
        type: 'Holy Site',
        icon: 'fa-mountain-sun',
        density: 30,
        temperature: 42,
        activeUnits: 12,
        status: 'normal'
    },
    {
        id: 'muzdalifah',
        name: 'Muzdalifah',
        type: 'Open Area',
        icon: 'fa-moon',
        density: 25,
        temperature: 35,
        activeUnits: 8,
        status: 'normal'
    },
    {
        id: 'madinah',
        name: 'Madinah',
        type: 'City Sector',
        icon: 'fa-city',
        density: 55,
        temperature: 34,
        activeUnits: 34,
        status: 'normal'
    },
    {
        id: 'madinah-haram',
        name: 'Madinah Haram',
        type: 'Holy Site',
        icon: 'fa-mosque',
        density: 78,
        temperature: 33,
        activeUnits: 65,
        status: 'warning'
    }
];

// Helper to determine status based on density if not hardcoded
function getStatusDisplay(status) {
    switch(status) {
        case 'normal': return 'Normal';
        case 'warning': return 'High Load';
        case 'critical': return 'Critical';
        default: return 'Unknown';
    }
}

// Render Areas
function renderAreas() {
    const grid = document.getElementById('areasGrid');
    grid.innerHTML = '';

    areas.forEach(area => {
        const card = document.createElement('div');
        card.className = `area-card glass-panel ${area.status}`;
        
        card.innerHTML = `
            <div class="area-header">
                <div class="area-title">
                    <div class="area-icon">
                        <i class="fa-solid ${area.icon}"></i>
                    </div>
                    <div>
                        <h3>${area.name}</h3>
                        <span>${area.type}</span>
                    </div>
                </div>
                <span class="status-badge ${area.status}">${getStatusDisplay(area.status)}</span>
            </div>
            
            <div class="area-metrics">
                <div class="metric">
                    <span class="metric-label"><i class="fa-solid fa-users"></i> Crowd Density</span>
                    <span class="metric-value">${area.density}%</span>
                </div>
                <div class="metric">
                    <span class="metric-label"><i class="fa-solid fa-temperature-half"></i> Temperature</span>
                    <span class="metric-value">${area.temperature}°C</span>
                </div>
            </div>
            
            <div class="density-bar-bg">
                <div class="density-bar-fill" style="width: ${area.density}%"></div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Simulate real-time updates
function simulateRealTimeUpdates() {
    setInterval(() => {
        areas.forEach(area => {
            // Random fluctuation -2 to +2 for density
            const change = Math.floor(Math.random() * 5) - 2;
            area.density = Math.max(0, Math.min(100, area.density + change));
            
            // Update status based on new density
            if (area.density > 90) area.status = 'critical';
            else if (area.density > 75) area.status = 'warning';
            else area.status = 'normal';
        });
        
        renderAreas();
    }, 5000); // Update every 5 seconds
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderAreas();
    simulateRealTimeUpdates();
});
