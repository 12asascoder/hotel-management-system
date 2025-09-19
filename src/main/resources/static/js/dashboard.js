// Dashboard functionality
async function loadDashboard() {
    try {
        // Load dashboard statistics
        await loadDashboardStats();
        await loadRecentActivities();
    } catch (error) {
        console.error('Error loading dashboard:', error);
        showAlert('Error loading dashboard data', 'error');
    }
}

async function loadDashboardStats() {
    try {
        // Fetch room stats
        const roomStatsResponse = await authenticatedRequest(`${API_BASE_URL}/rooms/stats`);
        if (roomStatsResponse && roomStatsResponse.ok) {
            const roomStats = await roomStatsResponse.json();
            document.getElementById('total-rooms').textContent = roomStats.total || 0;
            document.getElementById('available-rooms').textContent = roomStats.available || 0;
            document.getElementById('occupied-rooms').textContent = roomStats.occupied || 0;
        }

        // Fetch guest count
        const guestsResponse = await authenticatedRequest(`${API_BASE_URL}/guests`);
        if (guestsResponse && guestsResponse.ok) {
            const guests = await guestsResponse.json();
            document.getElementById('total-guests').textContent = guests.length || 0;
        }

        // Fetch reservation stats
        const reservationStatsResponse = await authenticatedRequest(`${API_BASE_URL}/reservations/stats`);
        if (reservationStatsResponse && reservationStatsResponse.ok) {
            const reservationStats = await reservationStatsResponse.json();
            document.getElementById('active-reservations').textContent = reservationStats.checkedIn || 0;
        }

        // Fetch today's check-ins
        const todayCheckinsResponse = await authenticatedRequest(`${API_BASE_URL}/reservations/today/checkins`);
        if (todayCheckinsResponse && todayCheckinsResponse.ok) {
            const todayCheckins = await todayCheckinsResponse.json();
            document.getElementById('checkins-today').textContent = todayCheckins.length || 0;
        }

    } catch (error) {
        console.error('Error loading dashboard stats:', error);
    }
}

async function loadRecentActivities() {
    try {
        const activitiesContainer = document.getElementById('recent-activities');
        activitiesContainer.innerHTML = '<p>Loading recent activities...</p>';

        // Get recent reservations
        const reservationsResponse = await authenticatedRequest(`${API_BASE_URL}/reservations`);
        if (reservationsResponse && reservationsResponse.ok) {
            const reservations = await reservationsResponse.json();
            
            // Sort by creation date and take the 5 most recent
            const recentReservations = reservations
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .slice(0, 5);

            let activitiesHtml = '';
            if (recentReservations.length > 0) {
                activitiesHtml = '<ul>';
                recentReservations.forEach(reservation => {
                    const date = formatDate(reservation.createdAt);
                    const guestName = reservation.guest ? 
                        `${reservation.guest.firstName} ${reservation.guest.lastName}` : 'Unknown Guest';
                    const roomNumber = reservation.room ? reservation.room.roomNumber : 'Unknown Room';
                    
                    activitiesHtml += `
                        <li style="margin-bottom: 10px; padding: 10px; background: rgba(102, 126, 234, 0.1); border-radius: 8px;">
                            <strong>${guestName}</strong> made a reservation for room <strong>${roomNumber}</strong>
                            <br><small style="color: #666;">Status: ${reservation.status} | ${date}</small>
                        </li>
                    `;
                });
                activitiesHtml += '</ul>';
            } else {
                activitiesHtml = '<p style="color: #666;">No recent activities found.</p>';
            }

            activitiesContainer.innerHTML = activitiesHtml;
        } else {
            activitiesContainer.innerHTML = '<p style="color: #666;">Unable to load recent activities.</p>';
        }
    } catch (error) {
        console.error('Error loading recent activities:', error);
        const activitiesContainer = document.getElementById('recent-activities');
        activitiesContainer.innerHTML = '<p style="color: #666;">Error loading recent activities.</p>';
    }
}

async function loadReports() {
    try {
        // Load occupancy rate
        const roomStatsResponse = await authenticatedRequest(`${API_BASE_URL}/rooms/stats`);
        if (roomStatsResponse && roomStatsResponse.ok) {
            const roomStats = await roomStatsResponse.json();
            const occupancyRate = roomStats.total > 0 ? 
                Math.round((roomStats.occupied / roomStats.total) * 100) : 0;
            document.getElementById('occupancy-rate').textContent = `${occupancyRate}%`;
            document.getElementById('maintenance-rooms').textContent = roomStats.maintenance || 0;
        }

        // Calculate revenue (placeholder - you'd want to implement actual revenue calculation)
        document.getElementById('revenue-today').textContent = '$0';
        document.getElementById('avg-stay').textContent = '0 days';

    } catch (error) {
        console.error('Error loading reports:', error);
        showAlert('Error loading reports data', 'error');
    }
}