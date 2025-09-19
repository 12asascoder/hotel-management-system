// Rooms management functionality
async function loadRooms() {
    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/rooms`);
        if (response && response.ok) {
            const rooms = await response.json();
            displayRooms(rooms);
        } else {
            showAlert('Error loading rooms', 'error');
        }
    } catch (error) {
        console.error('Error loading rooms:', error);
        showAlert('Error loading rooms', 'error');
    }
}

function displayRooms(rooms) {
    const tableBody = document.getElementById('rooms-table-body');
    if (!tableBody) return;

    if (rooms.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="text-center">No rooms found</td></tr>';
        return;
    }

    tableBody.innerHTML = rooms.map(room => `
        <tr>
            <td>${room.roomNumber}</td>
            <td>${room.roomType}</td>
            <td>
                <span class="status-badge status-${room.status.toLowerCase()}">${room.status}</span>
            </td>
            <td>${formatCurrency(room.pricePerNight)}</td>
            <td>${room.capacity}</td>
            <td>
                <div class="d-flex gap-2">
                    <button class="btn btn-warning" onclick="editRoom(${room.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteRoom(${room.id})">Delete</button>
                    <button class="btn btn-secondary" onclick="changeRoomStatus(${room.id}, '${room.status}')">Status</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function showAddRoomModal() {
    const modalHtml = `
        <div class="modal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; justify-content: center; align-items: center;">
            <div class="card" style="width: 500px; max-width: 90vw;">
                <h3>Add New Room</h3>
                <form id="add-room-form">
                    <div class="form-group">
                        <label for="roomNumber">Room Number</label>
                        <input type="text" id="roomNumber" name="roomNumber" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="roomType">Room Type</label>
                        <select id="roomType" name="roomType" class="form-control" required>
                            <option value="">Select Type</option>
                            <option value="SINGLE">Single</option>
                            <option value="DOUBLE">Double</option>
                            <option value="SUITE">Suite</option>
                            <option value="DELUXE">Deluxe</option>
                            <option value="PRESIDENTIAL">Presidential</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="pricePerNight">Price per Night</label>
                        <input type="number" id="pricePerNight" name="pricePerNight" class="form-control" step="0.01" required>
                    </div>
                    <div class="form-group">
                        <label for="capacity">Capacity</label>
                        <input type="number" id="capacity" name="capacity" class="form-control" min="1" required>
                    </div>
                    <div class="form-group">
                        <label for="description">Description</label>
                        <textarea id="description" name="description" class="form-control" rows="3"></textarea>
                    </div>
                    <div class="form-group">
                        <label for="amenities">Amenities</label>
                        <input type="text" id="amenities" name="amenities" class="form-control" placeholder="WiFi, TV, AC, etc.">
                    </div>
                    <div class="d-flex justify-content-between gap-2 mt-3">
                        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                        <button type="submit" class="btn btn-primary">Add Room</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    showModal(modalHtml);
    
    document.getElementById('add-room-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        await addRoom();
    });
}

async function addRoom() {
    try {
        const formData = new FormData(document.getElementById('add-room-form'));
        const roomData = {
            roomNumber: formData.get('roomNumber'),
            roomType: formData.get('roomType'),
            pricePerNight: parseFloat(formData.get('pricePerNight')),
            capacity: parseInt(formData.get('capacity')),
            description: formData.get('description'),
            amenities: formData.get('amenities'),
            status: 'AVAILABLE'
        };

        const response = await authenticatedRequest(`${API_BASE_URL}/rooms`, {
            method: 'POST',
            body: JSON.stringify(roomData)
        });

        if (response && response.ok) {
            showAlert('Room added successfully!');
            closeModal();
            loadRooms();
        } else {
            const errorText = await response.text();
            showAlert(errorText, 'error');
        }
    } catch (error) {
        console.error('Error adding room:', error);
        showAlert('Error adding room', 'error');
    }
}

async function editRoom(roomId) {
    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/rooms/${roomId}`);
        if (response && response.ok) {
            const room = await response.json();
            showEditRoomModal(room);
        }
    } catch (error) {
        console.error('Error fetching room:', error);
        showAlert('Error fetching room data', 'error');
    }
}

function showEditRoomModal(room) {
    const modalHtml = `
        <div class="modal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; justify-content: center; align-items: center;">
            <div class="card" style="width: 500px; max-width: 90vw;">
                <h3>Edit Room</h3>
                <form id="edit-room-form">
                    <input type="hidden" id="edit-room-id" value="${room.id}">
                    <div class="form-group">
                        <label for="edit-roomNumber">Room Number</label>
                        <input type="text" id="edit-roomNumber" name="roomNumber" class="form-control" value="${room.roomNumber}" required>
                    </div>
                    <div class="form-group">
                        <label for="edit-roomType">Room Type</label>
                        <select id="edit-roomType" name="roomType" class="form-control" required>
                            <option value="SINGLE" ${room.roomType === 'SINGLE' ? 'selected' : ''}>Single</option>
                            <option value="DOUBLE" ${room.roomType === 'DOUBLE' ? 'selected' : ''}>Double</option>
                            <option value="SUITE" ${room.roomType === 'SUITE' ? 'selected' : ''}>Suite</option>
                            <option value="DELUXE" ${room.roomType === 'DELUXE' ? 'selected' : ''}>Deluxe</option>
                            <option value="PRESIDENTIAL" ${room.roomType === 'PRESIDENTIAL' ? 'selected' : ''}>Presidential</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="edit-pricePerNight">Price per Night</label>
                        <input type="number" id="edit-pricePerNight" name="pricePerNight" class="form-control" value="${room.pricePerNight}" step="0.01" required>
                    </div>
                    <div class="form-group">
                        <label for="edit-capacity">Capacity</label>
                        <input type="number" id="edit-capacity" name="capacity" class="form-control" value="${room.capacity}" min="1" required>
                    </div>
                    <div class="form-group">
                        <label for="edit-description">Description</label>
                        <textarea id="edit-description" name="description" class="form-control" rows="3">${room.description || ''}</textarea>
                    </div>
                    <div class="form-group">
                        <label for="edit-amenities">Amenities</label>
                        <input type="text" id="edit-amenities" name="amenities" class="form-control" value="${room.amenities || ''}">
                    </div>
                    <div class="d-flex justify-content-between gap-2 mt-3">
                        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                        <button type="submit" class="btn btn-primary">Update Room</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    showModal(modalHtml);
    
    document.getElementById('edit-room-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        await updateRoom();
    });
}

async function updateRoom() {
    try {
        const roomId = document.getElementById('edit-room-id').value;
        const formData = new FormData(document.getElementById('edit-room-form'));
        const roomData = {
            roomNumber: formData.get('roomNumber'),
            roomType: formData.get('roomType'),
            pricePerNight: parseFloat(formData.get('pricePerNight')),
            capacity: parseInt(formData.get('capacity')),
            description: formData.get('description'),
            amenities: formData.get('amenities')
        };

        const response = await authenticatedRequest(`${API_BASE_URL}/rooms/${roomId}`, {
            method: 'PUT',
            body: JSON.stringify(roomData)
        });

        if (response && response.ok) {
            showAlert('Room updated successfully!');
            closeModal();
            loadRooms();
        } else {
            const errorText = await response.text();
            showAlert(errorText, 'error');
        }
    } catch (error) {
        console.error('Error updating room:', error);
        showAlert('Error updating room', 'error');
    }
}

async function deleteRoom(roomId) {
    if (!confirm('Are you sure you want to delete this room?')) {
        return;
    }

    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/rooms/${roomId}`, {
            method: 'DELETE'
        });

        if (response && response.ok) {
            showAlert('Room deleted successfully!');
            loadRooms();
        } else {
            const errorText = await response.text();
            showAlert(errorText, 'error');
        }
    } catch (error) {
        console.error('Error deleting room:', error);
        showAlert('Error deleting room', 'error');
    }
}

function changeRoomStatus(roomId, currentStatus) {
    const statuses = ['AVAILABLE', 'OCCUPIED', 'MAINTENANCE', 'OUT_OF_ORDER'];
    const options = statuses.map(status => 
        `<option value="${status}" ${status === currentStatus ? 'selected' : ''}>${status}</option>`
    ).join('');

    const modalHtml = `
        <div class="modal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; justify-content: center; align-items: center;">
            <div class="card" style="width: 400px; max-width: 90vw;">
                <h3>Change Room Status</h3>
                <div class="form-group">
                    <label for="new-status">New Status</label>
                    <select id="new-status" class="form-control">
                        ${options}
                    </select>
                </div>
                <div class="d-flex justify-content-between gap-2 mt-3">
                    <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    <button type="button" class="btn btn-primary" onclick="updateRoomStatus(${roomId})">Update Status</button>
                </div>
            </div>
        </div>
    `;
    
    showModal(modalHtml);
}

async function updateRoomStatus(roomId) {
    try {
        const newStatus = document.getElementById('new-status').value;
        const response = await authenticatedRequest(`${API_BASE_URL}/rooms/${roomId}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status: newStatus })
        });

        if (response && response.ok) {
            showAlert('Room status updated successfully!');
            closeModal();
            loadRooms();
        } else {
            const errorText = await response.text();
            showAlert(errorText, 'error');
        }
    } catch (error) {
        console.error('Error updating room status:', error);
        showAlert('Error updating room status', 'error');
    }
}