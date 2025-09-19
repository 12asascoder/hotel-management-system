package com.hotelmanagement.repository;

import com.hotelmanagement.model.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, Long> {
    
    List<Reservation> findByGuestId(Long guestId);
    
    List<Reservation> findByRoomId(Long roomId);
    
    List<Reservation> findByStatus(Reservation.ReservationStatus status);
    
    @Query("SELECT r FROM Reservation r WHERE r.checkInDate = :date")
    List<Reservation> findByCheckInDate(@Param("date") LocalDate date);
    
    @Query("SELECT r FROM Reservation r WHERE r.checkOutDate = :date")
    List<Reservation> findByCheckOutDate(@Param("date") LocalDate date);
    
    @Query("SELECT r FROM Reservation r WHERE " +
           "r.checkInDate <= :endDate AND r.checkOutDate >= :startDate")
    List<Reservation> findReservationsInDateRange(@Param("startDate") LocalDate startDate, 
                                                  @Param("endDate") LocalDate endDate);
    
    @Query("SELECT r FROM Reservation r WHERE r.room.id = :roomId AND " +
           "(r.checkInDate <= :checkOut AND r.checkOutDate >= :checkIn) AND " +
           "r.status NOT IN ('CANCELLED', 'CHECKED_OUT')")
    List<Reservation> findConflictingReservations(@Param("roomId") Long roomId,
                                                  @Param("checkIn") LocalDate checkIn,
                                                  @Param("checkOut") LocalDate checkOut);
    
    @Query("SELECT COUNT(r) FROM Reservation r WHERE r.status = :status")
    long countByStatus(@Param("status") Reservation.ReservationStatus status);
    
    @Query("SELECT r FROM Reservation r WHERE r.status = 'CHECKED_IN'")
    List<Reservation> findCurrentlyCheckedIn();
}