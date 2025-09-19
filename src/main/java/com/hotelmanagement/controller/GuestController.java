package com.hotelmanagement.controller;

import com.hotelmanagement.model.Guest;
import com.hotelmanagement.service.GuestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/guests")
public class GuestController {

    @Autowired
    private GuestService guestService;

    @GetMapping
    public ResponseEntity<List<Guest>> getAllGuests() {
        List<Guest> guests = guestService.getAllGuests();
        return ResponseEntity.ok(guests);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Guest> getGuestById(@PathVariable Long id) {
        Optional<Guest> guest = guestService.getGuestById(id);
        return guest.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<Guest> getGuestByEmail(@PathVariable String email) {
        Optional<Guest> guest = guestService.getGuestByEmail(email);
        return guest.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createGuest(@RequestBody Guest guest) {
        try {
            if (!guestService.isEmailUnique(guest.getEmail(), null)) {
                return ResponseEntity.badRequest()
                        .body("Email already exists");
            }
            Guest savedGuest = guestService.saveGuest(guest);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedGuest);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error creating guest: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateGuest(@PathVariable Long id, @RequestBody Guest guest) {
        try {
            Optional<Guest> existingGuest = guestService.getGuestById(id);
            if (existingGuest.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            if (!guestService.isEmailUnique(guest.getEmail(), id)) {
                return ResponseEntity.badRequest()
                        .body("Email already exists");
            }

            guest.setId(id);
            guest.setCreatedAt(existingGuest.get().getCreatedAt());
            Guest updatedGuest = guestService.updateGuest(guest);
            return ResponseEntity.ok(updatedGuest);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error updating guest: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteGuest(@PathVariable Long id) {
        try {
            Optional<Guest> guest = guestService.getGuestById(id);
            if (guest.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            guestService.deleteGuest(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error deleting guest: " + e.getMessage());
        }
    }

    @GetMapping("/search/{searchTerm}")
    public ResponseEntity<List<Guest>> searchGuests(@PathVariable String searchTerm) {
        List<Guest> guests = guestService.searchGuests(searchTerm);
        return ResponseEntity.ok(guests);
    }
}