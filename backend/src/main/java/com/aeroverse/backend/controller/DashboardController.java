package com.aeroverse.backend.controller;

import com.aeroverse.backend.dto.DashboardStatsResponse;
import com.aeroverse.backend.model.Booking;
import com.aeroverse.backend.model.BookingStatus;
import com.aeroverse.backend.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/v1/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final BookingService bookingService;

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsResponse> getStats(Authentication authentication) {
        String userEmail = authentication.getName();
        List<Booking> bookings = bookingService.getUserBookings(userEmail);
        
        int upcoming = 0;
        int milesFlown = 0;
        double totalSpent = 0;
        int validBookingsCount = 0;
        
        for (Booking booking : bookings) {
            if (booking.getStatus() == BookingStatus.CANCELLED) {
                continue;
            }
            if (booking.getFlight() == null || booking.getFlight().getDepartureTime() == null) {
                continue;
            }
            
            validBookingsCount++;
            totalSpent += booking.getTotalPrice() != null ? booking.getTotalPrice() : 0;
            if (booking.getFlight().getDepartureTime().isAfter(LocalDateTime.now())) {
                upcoming++;
            } else {
                // Approximate miles as a random calculation for MVP based on flight id
                milesFlown += 1000 + (booking.getFlight().getId() * 150);
            }
        }

        String frequentFlyerTier = "BRONZE";
        Integer milesToNextTier = 5000;
        if (milesFlown < 5000) {
            milesToNextTier = 5000 - milesFlown;
        } else if (milesFlown < 15000) {
            frequentFlyerTier = "SILVER";
            milesToNextTier = 15000 - milesFlown;
        } else if (milesFlown < 50000) {
            frequentFlyerTier = "GOLD";
            milesToNextTier = 50000 - milesFlown;
        } else {
            frequentFlyerTier = "PLATINUM";
            milesToNextTier = 0;
        }

        DashboardStatsResponse stats = DashboardStatsResponse.builder()
                .totalFlights(validBookingsCount)
                .upcomingFlights(upcoming)
                .milesFlown(milesFlown)
                .totalSpent(totalSpent)
                .frequentFlyerTier(frequentFlyerTier)
                .milesToNextTier(milesToNextTier)
                .build();

        return ResponseEntity.ok(stats);
    }
}
