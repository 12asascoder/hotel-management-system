package com.hotelmanagement.controller;

import com.hotelmanagement.model.Reservation;
import com.hotelmanagement.service.ReservationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/reservations")
public class ReservationController {

    @Autowired
    private ReservationService reservationService;

    @GetMapping
    public ResponseEntity<List<Reservation>> getAllReservations() {
        List<Reservation> reservations = reservationService.getAllReservations();
        return ResponseEntity.ok(reservations);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Reservation> getReservationById(@PathVariable Long id) {
        Optional<Reservation> reservation = reservationService.getReservationById(id);
        return reservation.map(ResponseEntity::ok)
                         .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createReservation(@RequestBody Reservation reservation) {
        try {
            // Check room availability
            if (!reservationService.isRoomAvailable(
                    reservation.getRoom().getId(),
                    reservation.getCheckInDate(),
                    reservation.getCheckOutDate())) {
                return ResponseEntity.badRequest()
                        .body("Room is not available for the selected dates");
            }
            
            Reservation savedReservation = reservationService.saveReservation(reservation);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedReservation);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error creating reservation: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateReservation(@PathVariable Long id, @RequestBody Reservation reservation) {
        try {
            Optional<Reservation> existingReservation = reservationService.getReservationById(id);
            if (existingReservation.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            reservation.setId(id);
            reservation.setCreatedAt(existingReservation.get().getCreatedAt());
            Reservation updatedReservation = reservationService.updateReservation(reservation);
            return ResponseEntity.ok(updatedReservation);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error updating reservation: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteReservation(@PathVariable Long id) {
        try {
            Optional<Reservation> reservation = reservationService.getReservationById(id);
            if (reservation.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            reservationService.deleteReservation(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error deleting reservation: " + e.getMessage());
        }
    }

    @GetMapping("/guest/{guestId}")
    public ResponseEntity<List<Reservation>> getReservationsByGuest(@PathVariable Long guestId) {
        List<Reservation> reservations = reservationService.getReservationsByGuest(guestId);
        return ResponseEntity.ok(reservations);
    }

    @GetMapping("/room/{roomId}")
    public ResponseEntity<List<Reservation>> getReservationsByRoom(@PathVariable Long roomId) {
        List<Reservation> reservations = reservationService.getReservationsByRoom(roomId);
        return ResponseEntity.ok(reservations);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Reservation>> getReservationsByStatus(@PathVariable Reservation.ReservationStatus status) {
        List<Reservation> reservations = reservationService.getReservationsByStatus(status);
        return ResponseEntity.ok(reservations);
    }

    @GetMapping("/today/checkins")
    public ResponseEntity<List<Reservation>> getTodayCheckIns() {
        List<Reservation> reservations = reservationService.getTodayCheckIns();
        return ResponseEntity.ok(reservations);
    }

    @GetMapping("/today/checkouts")
    public ResponseEntity<List<Reservation>> getTodayCheckOuts() {
        List<Reservation> reservations = reservationService.getTodayCheckOuts();
        return ResponseEntity.ok(reservations);
    }

    @GetMapping("/current/checkedin")
    public ResponseEntity<List<Reservation>> getCurrentlyCheckedIn() {
        List<Reservation> reservations = reservationService.getCurrentlyCheckedIn();
        return ResponseEntity.ok(reservations);
    }

    @PostMapping("/{id}/checkin")
    public ResponseEntity<?> checkIn(@PathVariable Long id) {
        try {
            Reservation reservation = reservationService.checkIn(id);
            if (reservation == null) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.ok(reservation);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error checking in: " + e.getMessage());
        }
    }

    @PostMapping("/{id}/checkout")
    public ResponseEntity<?> checkOut(@PathVariable Long id) {
        try {
            Reservation reservation = reservationService.checkOut(id);
            if (reservation == null) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.ok(reservation);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error checking out: " + e.getMessage());
        }
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<?> cancelReservation(@PathVariable Long id) {
        try {
            Reservation reservation = reservationService.cancelReservation(id);
            if (reservation == null) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.ok(reservation);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error cancelling reservation: " + e.getMessage());
        }
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getReservationStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", reservationService.getAllReservations().size());
        stats.put("pending", reservationService.countReservationsByStatus(Reservation.ReservationStatus.PENDING));
        stats.put("confirmed", reservationService.countReservationsByStatus(Reservation.ReservationStatus.CONFIRMED));
        stats.put("checkedIn", reservationService.countReservationsByStatus(Reservation.ReservationStatus.CHECKED_IN));
        stats.put("checkedOut", reservationService.countReservationsByStatus(Reservation.ReservationStatus.CHECKED_OUT));
        stats.put("cancelled", reservationService.countReservationsByStatus(Reservation.ReservationStatus.CANCELLED));
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/daterange/{startDate}/{endDate}")
    public ResponseEntity<List<Reservation>> getReservationsInDateRange(
            @PathVariable String startDate,
            @PathVariable String endDate) {
        try {
            LocalDate start = LocalDate.parse(startDate);
            LocalDate end = LocalDate.parse(endDate);
            List<Reservation> reservations = reservationService.getReservationsInDateRange(start, end);
            return ResponseEntity.ok(reservations);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}