package com.hotelmanagement.service;

import com.hotelmanagement.model.Guest;
import com.hotelmanagement.repository.GuestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class GuestService {

    @Autowired
    private GuestRepository guestRepository;

    public List<Guest> getAllGuests() {
        return guestRepository.findAll();
    }

    public Optional<Guest> getGuestById(Long id) {
        return guestRepository.findById(id);
    }

    public Optional<Guest> getGuestByEmail(String email) {
        return guestRepository.findByEmail(email);
    }

    public Guest saveGuest(Guest guest) {
        return guestRepository.save(guest);
    }

    public Guest updateGuest(Guest guest) {
        return guestRepository.save(guest);
    }

    public void deleteGuest(Long id) {
        guestRepository.deleteById(id);
    }

    public List<Guest> searchGuests(String searchTerm) {
        return guestRepository.searchGuests(searchTerm);
    }

    public boolean isEmailUnique(String email, Long excludeId) {
        Optional<Guest> existing = guestRepository.findByEmail(email);
        return existing.isEmpty() || (excludeId != null && existing.get().getId().equals(excludeId));
    }

    public boolean existsByEmail(String email) {
        return guestRepository.existsByEmail(email);
    }
}