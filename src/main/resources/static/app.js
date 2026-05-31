const API_URL = '/api/sos';

// DOM Elements
const form = document.getElementById('sos-form');
const alertsContainer = document.getElementById('alerts-container');
const activeCount = document.getElementById('active-count');
const clockElement = document.getElementById('clock');

// Clock Update
function updateClock() {
    const now = new Date();
    clockElement.textContent = now.toLocaleTimeString('en-US', { hour12: false });
}
setInterval(updateClock, 1000);
updateClock();

// Fetch and Render Alerts
async function fetchAlerts() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to fetch data');
        const data = await response.json();
        renderAlerts(data);
    } catch (error) {
        console.error('Error fetching alerts:', error);
    }
}

// Render Alerts into DOM
function renderAlerts(alerts) {
    alertsContainer.innerHTML = '';
    activeCount.textContent = alerts.length;

    // Sort: High urgency first, then pending first
    const sortedAlerts = alerts.sort((a, b) => {
        const urgencyMap = { 'High': 3, 'Medium': 2, 'Low': 1 };
        if (a.status === 'Pending' && b.status !== 'Pending') return -1;
        if (a.status !== 'Pending' && b.status === 'Pending') return 1;
        return urgencyMap[b.urgencyLevel] - urgencyMap[a.urgencyLevel];
    });

    sortedAlerts.forEach(alert => {
        const card = document.createElement('div');
        
        // CSS classes based on status and urgency
        let statusClass = alert.status === 'Pending' ? 'badge-pending' : 'badge-dispatched';
        let cardStatusClass = alert.status === 'Pending' ? `urgency-${alert.urgencyLevel}` : 'status-Dispatched';

        card.className = `alert-card ${cardStatusClass}`;
        
        const time = new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        card.innerHTML = `
            <div class="card-header">
                <div>
                    <div class="card-title">${alert.name}</div>
                    <div class="card-time">T+ ${time}</div>
                </div>
                <div class="badge ${statusClass}">${alert.status}</div>
            </div>
            <div class="card-body">
                <p>LOC: <span>${alert.location}</span></p>
                <p>REQ: <span>${alert.resourceNeeded}</span></p>
                <p>URG: <span>${alert.urgencyLevel}</span></p>
            </div>
            <div class="card-actions">
                ${alert.status === 'Pending' 
                    ? `<button class="btn btn-sm btn-dispatch" onclick="dispatchTeam('${alert.id}')">DISPATCH TEAM</button>`
                    : ''
                }
                <button class="btn btn-sm btn-rescue" onclick="markRescued('${alert.id}')">MARK RESCUED</button>
            </div>
        `;
        alertsContainer.appendChild(card);
    });
}

// Handle Form Submit (CREATE)
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const requestData = {
        name: document.getElementById('name').value,
        location: document.getElementById('location').value,
        urgencyLevel: document.getElementById('urgency').value,
        resourceNeeded: document.getElementById('resource').value
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestData)
        });

        if (response.ok) {
            form.reset();
            fetchAlerts();
        }
    } catch (error) {
        console.error('Error submitting form:', error);
    }
});

// Dispatch Team (UPDATE)
async function dispatchTeam(id) {
    try {
        const response = await fetch(`${API_URL}/${id}/dispatch`, {
            method: 'PUT'
        });
        
        if (response.ok) {
            fetchAlerts();
        }
    } catch (error) {
        console.error('Error dispatching team:', error);
    }
}

// Mark Rescued (DELETE)
async function markRescued(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            fetchAlerts();
        }
    } catch (error) {
        console.error('Error marking rescued:', error);
    }
}

// Initial fetch
fetchAlerts();

// Polling for updates (simulating live dashboard)
setInterval(fetchAlerts, 5000);
