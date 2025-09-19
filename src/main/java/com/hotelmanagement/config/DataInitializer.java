package com.hotelmanagement.config;

import com.hotelmanagement.model.Guest;
import com.hotelmanagement.model.Room;
import com.hotelmanagement.service.GuestService;
import com.hotelmanagement.service.RoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private RoomService roomService;

    @Autowired
    private GuestService guestService;

    @Override
    public void run(String... args) throws Exception {
        initializeRooms();
        initializeGuests();
    }

    private void initializeRooms() {
        if (roomService.getAllRooms().isEmpty()) {
            // Create sample rooms
            Room room1 = new Room("101", Room.RoomType.SINGLE, new BigDecimal("89.99"), 1);
            room1.setDescription("Comfortable single room with city view");
            room1.setAmenities("WiFi, TV, AC, Mini-fridge");
            roomService.saveRoom(room1);

            Room room2 = new Room("102", Room.RoomType.DOUBLE, new BigDecimal("129.99"), 2);
            room2.setDescription("Spacious double room with queen bed");
            room2.setAmenities("WiFi, TV, AC, Mini-fridge, Coffee maker");
            roomService.saveRoom(room2);

            Room room3 = new Room("201", Room.RoomType.SUITE, new BigDecimal("249.99"), 4);
            room3.setDescription("Luxury suite with separate living area");
            room3.setAmenities("WiFi, TV, AC, Mini-fridge, Coffee maker, Balcony");
            roomService.saveRoom(room3);

            Room room4 = new Room("301", Room.RoomType.DELUXE, new BigDecimal("189.99"), 3);
            room4.setDescription("Deluxe room with premium amenities");
            room4.setAmenities("WiFi, TV, AC, Mini-fridge, Coffee maker, Room service");
            roomService.saveRoom(room4);

            Room room5 = new Room("401", Room.RoomType.PRESIDENTIAL, new BigDecimal("499.99"), 6);
            room5.setDescription("Presidential suite with panoramic city views");
            room5.setAmenities("WiFi, TV, AC, Mini-fridge, Coffee maker, Balcony, Butler service");
            roomService.saveRoom(room5);

            Room room6 = new Room("103", Room.RoomType.SINGLE, new BigDecimal("89.99"), 1);
            room6.setDescription("Cozy single room perfect for solo travelers");
            room6.setAmenities("WiFi, TV, AC, Mini-fridge");
            roomService.saveRoom(room6);

            Room room7 = new Room("104", Room.RoomType.DOUBLE, new BigDecimal("129.99"), 2);
            room7.setDescription("Modern double room with garden view");
            room7.setAmenities("WiFi, TV, AC, Mini-fridge, Coffee maker");
            roomService.saveRoom(room7);

            Room room8 = new Room("202", Room.RoomType.SUITE, new BigDecimal("249.99"), 4);
            room8.setDescription("Family suite with connecting rooms");
            room8.setAmenities("WiFi, TV, AC, Mini-fridge, Coffee maker, Balcony, Kitchenette");
            roomService.saveRoom(room8);

            System.out.println("Sample rooms initialized successfully!");
        }
    }

    private void initializeGuests() {
        if (guestService.getAllGuests().isEmpty()) {
            // Create sample guests
            Guest guest1 = new Guest("John", "Doe", "john.doe@email.com", "+1-555-0101");
            guest1.setAddress("123 Main St, New York, NY 10001");
            guest1.setIdNumber("DL123456789");
            guest1.setNationality("American");
            guestService.saveGuest(guest1);

            Guest guest2 = new Guest("Jane", "Smith", "jane.smith@email.com", "+1-555-0102");
            guest2.setAddress("456 Oak Ave, Los Angeles, CA 90210");
            guest2.setIdNumber("DL987654321");
            guest2.setNationality("American");
            guestService.saveGuest(guest2);

            Guest guest3 = new Guest("Carlos", "Rodriguez", "carlos.rodriguez@email.com", "+1-555-0103");
            guest3.setAddress("789 Pine St, Miami, FL 33101");
            guest3.setIdNumber("DL456789123");
            guest3.setNationality("American");
            guestService.saveGuest(guest3);

            Guest guest4 = new Guest("Emily", "Johnson", "emily.johnson@email.com", "+1-555-0104");
            guest4.setAddress("321 Elm St, Chicago, IL 60601");
            guest4.setIdNumber("DL654321987");
            guest4.setNationality("American");
            guestService.saveGuest(guest4);

            Guest guest5 = new Guest("David", "Wilson", "david.wilson@email.com", "+1-555-0105");
            guest5.setAddress("654 Maple Dr, Seattle, WA 98101");
            guest5.setIdNumber("DL789123456");
            guest5.setNationality("American");
            guestService.saveGuest(guest5);

            System.out.println("Sample guests initialized successfully!");
        }
    }
}