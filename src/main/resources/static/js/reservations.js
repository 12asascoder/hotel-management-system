// Reservations management functionality
async function loadReservations() {
    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/reservations`);
        if (response && response.ok) {
            const reservations = await response.json();
            displayReservations(reservations);
        } else {
            showAlert('Error loading reservations', 'error');
        }
    } catch (error) {
        console.error('Error loading reservations:', error);
        showAlert('Error loading reservations', 'error');
    }
}

function displayReservations(reservations) {
    const tableBody = document.getElementById('reservations-table-body');
    if (!tableBody) return;

    if (reservations.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" class="text-center">No reservations found</td></tr>';
        return;
    }

    tableBody.innerHTML = reservations.map(reservation => {
        const guestName = reservation.guest ? 
            `${reservation.guest.firstName} ${reservation.guest.lastName}` : 'Unknown Guest';
        const roomNumber = reservation.room ? reservation.room.roomNumber : 'Unknown Room';
        const checkInDate = formatDate(reservation.checkInDate);
        const checkOutDate = formatDate(reservation.checkOutDate);
        const totalAmount = reservation.totalAmount ? formatCurrency(reservation.totalAmount) : 'N/A';
        
        return `
            <tr>
                <td>${guestName}</td>
                <td>${roomNumber}</td>
                <td>${checkInDate}</td>
                <td>${checkOutDate}</td>
                <td>
                    <span class="status-badge status-${reservation.status.toLowerCase()}">${reservation.status}</span>
                </td>
                <td>${totalAmount}</td>
                <td>
                    <div class="d-flex gap-2">
                        ${getReservationActions(reservation)}
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function getReservationActions(reservation) {
    let actions = `<button class="btn btn-warning" onclick="editReservation(${reservation.id})">Edit</button>`;
    
    switch(reservation.status) {
        case 'PENDING':
        case 'CONFIRMED':
            actions += `<button class="btn btn-success" onclick="checkIn(${reservation.id})">Check In</button>`;
            actions += `<button class="btn btn-danger" onclick="cancelReservation(${reservation.id})">Cancel</button>`;
            break;
        case 'CHECKED_IN':
            actions += `<button class="btn btn-primary" onclick="checkOut(${reservation.id})">Check Out</button>`;
            break;
        default:
            actions += `<button class="btn btn-danger" onclick="deleteReservation(${reservation.id})">Delete</button>`;
    }
    
    return actions;
}

function showAddReservationModal() {
    const modalHtml = `
        <div class="modal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; justify-content: center; align-items: center;">
            <div class="card" style="width: 600px; max-width: 90vw;">
                <h3>New Reservation</h3>
                <form id="add-reservation-form">
                    <div class="form-group">
                        <label for="guest-select">Guest</label>
                        <select id="guest-select" name="guestId" class="form-control" required>
                            <option value="">Loading guests...</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="room-select">Room</label>
                        <select id="room-select" name="roomId" class="form-control" required>
                            <option value="">Loading rooms...</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="checkInDate">Check-in Date</label>
                        <input type="date" id="checkInDate" name="checkInDate" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="checkOutDate">Check-out Date</label>
                        <input type="date" id="checkOutDate" name="checkOutDate" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="numberOfGuests">Number of Guests</label>
                        <input type="number" id="numberOfGuests" name="numberOfGuests" class="form-control" min="1" value="1" required>
                    </div>
                    <div class="form-group">
                        <label for="specialRequests">Special Requests</label>
                        <textarea id="specialRequests" name="specialRequests" class="form-control" rows="2"></textarea>
                    </div>
                    <div class="d-flex justify-content-between gap-2 mt-3">
                        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                        <button type="submit" class="btn btn-primary">Create Reservation</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    showModal(modalHtml);
    loadGuestsForSelect();
    loadRoomsForSelect();
    
    document.getElementById('add-reservation-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        await addReservation();
    });
}

async function loadGuestsForSelect() {
    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/guests`);
        if (response && response.ok) {
            const guests = await response.json();
            const select = document.getElementById('guest-select');
            select.innerHTML = '<option value="">Select a guest</option>' +
                guests.map(guest => 
                    `<option value="${guest.id}">${guest.firstName} ${guest.lastName} (${guest.email})</option>`
                ).join('');
        }
    } catch (error) {
        console.error('Error loading guests:', error);
    }
}

async function loadRoomsForSelect() {
    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/rooms/available`);
        if (response && response.ok) {
            const rooms = await response.json();
            const select = document.getElementById('room-select');
            select.innerHTML = '<option value="">Select a room</option>' +
                rooms.map(room => 
                    `<option value="${room.id}">${room.roomNumber} - ${room.roomType} (${formatCurrency(room.pricePerNight)}/night)</option>`
                ).join('');
        }
    } catch (error) {
        console.error('Error loading rooms:', error);
    }
}

async function addReservation() {
    try {
        const formData = new FormData(document.getElementById('add-reservation-form'));
        const reservationData = {
            guest: { id: parseInt(formData.get('guestId')) },
            room: { id: parseInt(formData.get('roomId')) },
            checkInDate: formData.get('checkInDate'),
            checkOutDate: formData.get('checkOutDate'),
            numberOfGuests: parseInt(formData.get('numberOfGuests')),
            specialRequests: formData.get('specialRequests'),
            status: 'PENDING'
        };

        const response = await authenticatedRequest(`${API_BASE_URL}/reservations`, {
            method: 'POST',
            body: JSON.stringify(reservationData)
        });

        if (response && response.ok) {
            showAlert('Reservation created successfully!');
            closeModal();
            loadReservations();
        } else {
            const errorText = await response.text();
            showAlert(errorText, 'error');
        }
    } catch (error) {
        console.error('Error creating reservation:', error);
        showAlert('Error creating reservation', 'error');
    }
}

async function editReservation(reservationId) {
    showAlert('Edit reservation functionality not implemented yet', 'error');
}

async function checkIn(reservationId) {
    if (!confirm('Confirm check-in for this reservation?')) {
        return;
    }
    
    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/reservations/${reservationId}/checkin`, {
            method: 'POST'
        });

        if (response && response.ok) {
            showAlert('Guest checked in successfully!');
            loadReservations();
        } else {
            const errorText = await response.text();
            showAlert(errorText, 'error');
        }
    } catch (error) {
        console.error('Error checking in:', error);
        showAlert('Error checking in', 'error');
    }
}

async function checkOut(reservationId) {
    if (!confirm('Confirm check-out for this reservation?')) {
        return;
    }
    
    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/reservations/${reservationId}/checkout`, {
            method: 'POST'
        });

        if (response && response.ok) {
            showAlert('Guest checked out successfully!');
            loadReservations();
        } else {
            const errorText = await response.text();
            showAlert(errorText, 'error');
        }
    } catch (error) {
        console.error('Error checking out:', error);
        showAlert('Error checking out', 'error');
    }
}

async function cancelReservation(reservationId) {
    if (!confirm('Are you sure you want to cancel this reservation?')) {
        return;
    }
    
    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/reservations/${reservationId}/cancel`, {
            method: 'POST'
        });

        if (response && response.ok) {
            showAlert('Reservation cancelled successfully!');
            loadReservations();
        } else {
            const errorText = await response.text();
            showAlert(errorText, 'error');
        }
    } catch (error) {
        console.error('Error cancelling reservation:', error);
        showAlert('Error cancelling reservation', 'error');
    }
}

async function deleteReservation(reservationId) {
    if (!confirm('Are you sure you want to delete this reservation?')) {
        return;
    }
    
    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/reservations/${reservationId}`, {
            method: 'DELETE'
        });

        if (response && response.ok) {
            showAlert('Reservation deleted successfully!');
            loadReservations();
        } else {
            const errorText = await response.text();
            showAlert(errorText, 'error');
        }
    } catch (error) {
        console.error('Error deleting reservation:', error);
        showAlert('Error deleting reservation', 'error');
    }
}