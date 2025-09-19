// Guests management functionality
async function loadGuests() {
    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/guests`);
        if (response && response.ok) {
            const guests = await response.json();
            displayGuests(guests);
        } else {
            showAlert('Error loading guests', 'error');
        }
    } catch (error) {
        console.error('Error loading guests:', error);
        showAlert('Error loading guests', 'error');
    }
}

function displayGuests(guests) {
    const tableBody = document.getElementById('guests-table-body');
    if (!tableBody) return;

    if (guests.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="text-center">No guests found</td></tr>';
        return;
    }

    tableBody.innerHTML = guests.map(guest => `
        <tr>
            <td>${guest.firstName} ${guest.lastName}</td>
            <td>${guest.email}</td>
            <td>${guest.phoneNumber || 'N/A'}</td>
            <td>${guest.address || 'N/A'}</td>
            <td>
                <div class="d-flex gap-2">
                    <button class="btn btn-warning" onclick="editGuest(${guest.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteGuest(${guest.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function showAddGuestModal() {
    const modalHtml = `
        <div class="modal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; justify-content: center; align-items: center;">
            <div class="card" style="width: 500px; max-width: 90vw;">
                <h3>Add New Guest</h3>
                <form id="add-guest-form">
                    <div class="form-group">
                        <label for="firstName">First Name</label>
                        <input type="text" id="firstName" name="firstName" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="lastName">Last Name</label>
                        <input type="text" id="lastName" name="lastName" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="phoneNumber">Phone Number</label>
                        <input type="tel" id="phoneNumber" name="phoneNumber" class="form-control">
                    </div>
                    <div class="form-group">
                        <label for="address">Address</label>
                        <textarea id="address" name="address" class="form-control" rows="2"></textarea>
                    </div>
                    <div class="form-group">
                        <label for="idNumber">ID Number</label>
                        <input type="text" id="idNumber" name="idNumber" class="form-control">
                    </div>
                    <div class="form-group">
                        <label for="nationality">Nationality</label>
                        <input type="text" id="nationality" name="nationality" class="form-control">
                    </div>
                    <div class="d-flex justify-content-between gap-2 mt-3">
                        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                        <button type="submit" class="btn btn-primary">Add Guest</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    showModal(modalHtml);
    
    document.getElementById('add-guest-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        await addGuest();
    });
}

async function addGuest() {
    try {
        const formData = new FormData(document.getElementById('add-guest-form'));
        const guestData = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phoneNumber: formData.get('phoneNumber'),
            address: formData.get('address'),
            idNumber: formData.get('idNumber'),
            nationality: formData.get('nationality')
        };

        const response = await authenticatedRequest(`${API_BASE_URL}/guests`, {
            method: 'POST',
            body: JSON.stringify(guestData)
        });

        if (response && response.ok) {
            showAlert('Guest added successfully!');
            closeModal();
            loadGuests();
        } else {
            const errorText = await response.text();
            showAlert(errorText, 'error');
        }
    } catch (error) {
        console.error('Error adding guest:', error);
        showAlert('Error adding guest', 'error');
    }
}

async function editGuest(guestId) {
    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/guests/${guestId}`);
        if (response && response.ok) {
            const guest = await response.json();
            showEditGuestModal(guest);
        }
    } catch (error) {
        console.error('Error fetching guest:', error);
        showAlert('Error fetching guest data', 'error');
    }
}

function showEditGuestModal(guest) {
    const modalHtml = `
        <div class="modal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; justify-content: center; align-items: center;">
            <div class="card" style="width: 500px; max-width: 90vw;">
                <h3>Edit Guest</h3>
                <form id="edit-guest-form">
                    <input type="hidden" id="edit-guest-id" value="${guest.id}">
                    <div class="form-group">
                        <label for="edit-firstName">First Name</label>
                        <input type="text" id="edit-firstName" name="firstName" class="form-control" value="${guest.firstName}" required>
                    </div>
                    <div class="form-group">
                        <label for="edit-lastName">Last Name</label>
                        <input type="text" id="edit-lastName" name="lastName" class="form-control" value="${guest.lastName}" required>
                    </div>
                    <div class="form-group">
                        <label for="edit-email">Email</label>
                        <input type="email" id="edit-email" name="email" class="form-control" value="${guest.email}" required>
                    </div>
                    <div class="form-group">
                        <label for="edit-phoneNumber">Phone Number</label>
                        <input type="tel" id="edit-phoneNumber" name="phoneNumber" class="form-control" value="${guest.phoneNumber || ''}">
                    </div>
                    <div class="form-group">
                        <label for="edit-address">Address</label>
                        <textarea id="edit-address" name="address" class="form-control" rows="2">${guest.address || ''}</textarea>
                    </div>
                    <div class="form-group">
                        <label for="edit-idNumber">ID Number</label>
                        <input type="text" id="edit-idNumber" name="idNumber" class="form-control" value="${guest.idNumber || ''}">
                    </div>
                    <div class="form-group">
                        <label for="edit-nationality">Nationality</label>
                        <input type="text" id="edit-nationality" name="nationality" class="form-control" value="${guest.nationality || ''}">
                    </div>
                    <div class="d-flex justify-content-between gap-2 mt-3">
                        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                        <button type="submit" class="btn btn-primary">Update Guest</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    showModal(modalHtml);
    
    document.getElementById('edit-guest-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        await updateGuest();
    });
}

async function updateGuest() {
    try {
        const guestId = document.getElementById('edit-guest-id').value;
        const formData = new FormData(document.getElementById('edit-guest-form'));
        const guestData = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phoneNumber: formData.get('phoneNumber'),
            address: formData.get('address'),
            idNumber: formData.get('idNumber'),
            nationality: formData.get('nationality')
        };

        const response = await authenticatedRequest(`${API_BASE_URL}/guests/${guestId}`, {
            method: 'PUT',
            body: JSON.stringify(guestData)
        });

        if (response && response.ok) {
            showAlert('Guest updated successfully!');
            closeModal();
            loadGuests();
        } else {
            const errorText = await response.text();
            showAlert(errorText, 'error');
        }
    } catch (error) {
        console.error('Error updating guest:', error);
        showAlert('Error updating guest', 'error');
    }
}

async function deleteGuest(guestId) {
    if (!confirm('Are you sure you want to delete this guest?')) {
        return;
    }

    try {
        const response = await authenticatedRequest(`${API_BASE_URL}/guests/${guestId}`, {
            method: 'DELETE'
        });

        if (response && response.ok) {
            showAlert('Guest deleted successfully!');
            loadGuests();
        } else {
            const errorText = await response.text();
            showAlert(errorText, 'error');
        }
    } catch (error) {
        console.error('Error deleting guest:', error);
        showAlert('Error deleting guest', 'error');
    }
}