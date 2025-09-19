package com.hotelmanagement.controller;

import com.hotelmanagement.model.Room;
import com.hotelmanagement.service.RoomService;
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
@RequestMapping("/api/rooms")
public class RoomController {

    @Autowired
    private RoomService roomService;

    @GetMapping
    public ResponseEntity<List<Room>> getAllRooms() {
        List<Room> rooms = roomService.getAllRooms();
        return ResponseEntity.ok(rooms);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Room> getRoomById(@PathVariable Long id) {
        Optional<Room> room = roomService.getRoomById(id);
        return room.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/number/{roomNumber}")
    public ResponseEntity<Room> getRoomByNumber(@PathVariable String roomNumber) {
        Optional<Room> room = roomService.getRoomByNumber(roomNumber);
        return room.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createRoom(@RequestBody Room room) {
        try {
            if (!roomService.isRoomNumberUnique(room.getRoomNumber(), null)) {
                return ResponseEntity.badRequest()
                        .body("Room number already exists");
            }
            Room savedRoom = roomService.saveRoom(room);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedRoom);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error creating room: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateRoom(@PathVariable Long id, @RequestBody Room room) {
        try {
            Optional<Room> existingRoom = roomService.getRoomById(id);
            if (existingRoom.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            if (!roomService.isRoomNumberUnique(room.getRoomNumber(), id)) {
                return ResponseEntity.badRequest()
                        .body("Room number already exists");
            }

            room.setId(id);
            Room updatedRoom = roomService.updateRoom(room);
            return ResponseEntity.ok(updatedRoom);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error updating room: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteRoom(@PathVariable Long id) {
        try {
            Optional<Room> room = roomService.getRoomById(id);
            if (room.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            roomService.deleteRoom(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error deleting room: " + e.getMessage());
        }
    }

    @GetMapping("/available")
    public ResponseEntity<List<Room>> getAvailableRooms() {
        List<Room> rooms = roomService.getAvailableRooms();
        return ResponseEntity.ok(rooms);
    }

    @GetMapping("/available/{checkIn}/{checkOut}")
    public ResponseEntity<List<Room>> getAvailableRoomsForDateRange(
            @PathVariable String checkIn,
            @PathVariable String checkOut) {
        try {
            LocalDate checkInDate = LocalDate.parse(checkIn);
            LocalDate checkOutDate = LocalDate.parse(checkOut);
            List<Room> rooms = roomService.getAvailableRoomsForDateRange(checkInDate, checkOutDate);
            return ResponseEntity.ok(rooms);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/type/{roomType}")
    public ResponseEntity<List<Room>> getRoomsByType(@PathVariable Room.RoomType roomType) {
        List<Room> rooms = roomService.getRoomsByType(roomType);
        return ResponseEntity.ok(rooms);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Room>> getRoomsByStatus(@PathVariable Room.RoomStatus status) {
        List<Room> rooms = roomService.getRoomsByStatus(status);
        return ResponseEntity.ok(rooms);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateRoomStatus(@PathVariable Long id, 
                                              @RequestBody Map<String, String> statusUpdate) {
        try {
            Room.RoomStatus status = Room.RoomStatus.valueOf(statusUpdate.get("status"));
            roomService.updateRoomStatus(id, status);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Error updating room status: " + e.getMessage());
        }
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getRoomStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", roomService.getAllRooms().size());
        stats.put("available", roomService.countRoomsByStatus(Room.RoomStatus.AVAILABLE));
        stats.put("occupied", roomService.countRoomsByStatus(Room.RoomStatus.OCCUPIED));
        stats.put("maintenance", roomService.countRoomsByStatus(Room.RoomStatus.MAINTENANCE));
        stats.put("outOfOrder", roomService.countRoomsByStatus(Room.RoomStatus.OUT_OF_ORDER));
        return ResponseEntity.ok(stats);
    }
}