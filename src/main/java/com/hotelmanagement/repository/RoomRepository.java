package com.hotelmanagement.repository;

import com.hotelmanagement.model.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    
    Optional<Room> findByRoomNumber(String roomNumber);
    
    List<Room> findByStatus(Room.RoomStatus status);
    
    List<Room> findByRoomType(Room.RoomType roomType);
    
    @Query("SELECT r FROM Room r WHERE r.status = 'AVAILABLE'")
    List<Room> findAvailableRooms();
    
    @Query("SELECT r FROM Room r WHERE r.id NOT IN " +
           "(SELECT res.room.id FROM Reservation res WHERE " +
           "(res.checkInDate <= :checkOut AND res.checkOutDate >= :checkIn) AND " +
           "res.status NOT IN ('CANCELLED', 'CHECKED_OUT'))")
    List<Room> findAvailableRoomsForDateRange(@Param("checkIn") LocalDate checkIn, 
                                              @Param("checkOut") LocalDate checkOut);
    
    @Query("SELECT COUNT(r) FROM Room r WHERE r.status = :status")
    long countByStatus(@Param("status") Room.RoomStatus status);
}