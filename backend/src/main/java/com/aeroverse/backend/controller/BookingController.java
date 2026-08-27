package com.aeroverse.backend.controller;

import com.aeroverse.backend.dto.BookingRequest;
import com.aeroverse.backend.model.Booking;
import com.aeroverse.backend.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    public ResponseEntity<Booking> createBooking(Authentication authentication, @RequestBody BookingRequest request) {
        String userEmail = authentication.getName();
        Booking booking = bookingService.createBooking(userEmail, request);
        return ResponseEntity.ok(booking);
    }

    @GetMapping("/my-bookings")
    public ResponseEntity<?> getMyBookings(Authentication authentication) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(bookingService.getUserBookings(userEmail));
    }
}
