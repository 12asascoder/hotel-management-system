package com.hotelmanagement.service;

import com.hotelmanagement.model.Reservation;
import com.hotelmanagement.model.Room;
import com.hotelmanagement.repository.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
public class ReservationService {

    @Autowired
    private ReservationRepository reservationRepository;

    @Autowired
    private RoomService roomService;

    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }

    public Optional<Reservation> getReservationById(Long id) {
        return reservationRepository.findById(id);
    }

    public Reservation saveReservation(Reservation reservation) {
        calculateTotalAmount(reservation);
        return reservationRepository.save(reservation);
    }

    public Reservation updateReservation(Reservation reservation) {
        calculateTotalAmount(reservation);
        return reservationRepository.save(reservation);
    }

    public void deleteReservation(Long id) {
        reservationRepository.deleteById(id);
    }

    public List<Reservation> getReservationsByGuest(Long guestId) {
        return reservationRepository.findByGuestId(guestId);
    }

    public List<Reservation> getReservationsByRoom(Long roomId) {
        return reservationRepository.findByRoomId(roomId);
    }

    public List<Reservation> getReservationsByStatus(Reservation.ReservationStatus status) {
        return reservationRepository.findByStatus(status);
    }

    public List<Reservation> getTodayCheckIns() {
        return reservationRepository.findByCheckInDate(LocalDate.now());
    }

    public List<Reservation> getTodayCheckOuts() {
        return reservationRepository.findByCheckOutDate(LocalDate.now());
    }

    public List<Reservation> getCurrentlyCheckedIn() {
        return reservationRepository.findCurrentlyCheckedIn();
    }

    public boolean isRoomAvailable(Long roomId, LocalDate checkIn, LocalDate checkOut) {
        List<Reservation> conflicts = reservationRepository.findConflictingReservations(roomId, checkIn, checkOut);
        return conflicts.isEmpty();
    }

    public Reservation checkIn(Long reservationId) {
        Optional<Reservation> reservationOpt = reservationRepository.findById(reservationId);
        if (reservationOpt.isPresent()) {
            Reservation reservation = reservationOpt.get();
            reservation.setStatus(Reservation.ReservationStatus.CHECKED_IN);
            reservation.setActualCheckIn(LocalDateTime.now());
            
            // Update room status
            roomService.updateRoomStatus(reservation.getRoom().getId(), Room.RoomStatus.OCCUPIED);
            
            return reservationRepository.save(reservation);
        }
        return null;
    }

    public Reservation checkOut(Long reservationId) {
        Optional<Reservation> reservationOpt = reservationRepository.findById(reservationId);
        if (reservationOpt.isPresent()) {
            Reservation reservation = reservationOpt.get();
            reservation.setStatus(Reservation.ReservationStatus.CHECKED_OUT);
            reservation.setActualCheckOut(LocalDateTime.now());
            
            // Update room status
            roomService.updateRoomStatus(reservation.getRoom().getId(), Room.RoomStatus.AVAILABLE);
            
            return reservationRepository.save(reservation);
        }
        return null;
    }

    public Reservation cancelReservation(Long reservationId) {
        Optional<Reservation> reservationOpt = reservationRepository.findById(reservationId);
        if (reservationOpt.isPresent()) {
            Reservation reservation = reservationOpt.get();
            reservation.setStatus(Reservation.ReservationStatus.CANCELLED);
            return reservationRepository.save(reservation);
        }
        return null;
    }

    public long countReservationsByStatus(Reservation.ReservationStatus status) {
        return reservationRepository.countByStatus(status);
    }

    private void calculateTotalAmount(Reservation reservation) {
        if (reservation.getRoom() != null && reservation.getCheckInDate() != null && reservation.getCheckOutDate() != null) {
            long nights = ChronoUnit.DAYS.between(reservation.getCheckInDate(), reservation.getCheckOutDate());
            BigDecimal totalAmount = reservation.getRoom().getPricePerNight().multiply(BigDecimal.valueOf(nights));
            reservation.setTotalAmount(totalAmount);
        }
    }

    public List<Reservation> getReservationsInDateRange(LocalDate startDate, LocalDate endDate) {
        return reservationRepository.findReservationsInDateRange(startDate, endDate);
    }
}