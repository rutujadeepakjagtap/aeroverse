package com.aeroverse.backend.controller;

import com.aeroverse.backend.dto.AdminStatsResponse;
import com.aeroverse.backend.model.Booking;
import com.aeroverse.backend.model.BookingStatus;
import com.aeroverse.backend.model.Flight;
import com.aeroverse.backend.model.FlightStatus;
import com.aeroverse.backend.repository.BookingRepository;
import com.aeroverse.backend.repository.FlightRepository;
import com.aeroverse.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
public class AdminController {

    private final BookingRepository bookingRepository;
    private final FlightRepository flightRepository;
    private final UserRepository userRepository;

    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AdminStatsResponse> getStats() {
        long totalUsers = userRepository.count();
        long totalBookings = bookingRepository.count();
        
        long activeFlights = flightRepository.findAll().stream()
            .filter(f -> f.getStatus() != FlightStatus.CANCELLED && f.getStatus() != FlightStatus.LANDED)
            .count();
            
        double totalRevenue = bookingRepository.findAll().stream()
            .filter(b -> b.getStatus() != BookingStatus.CANCELLED && b.getTotalPrice() != null)
            .mapToDouble(Booking::getTotalPrice)
            .sum();

        AdminStatsResponse response = AdminStatsResponse.builder()
            .totalUsers(totalUsers)
            .totalBookings(totalBookings)
            .activeFlights(activeFlights)
            .totalRevenue(totalRevenue)
            .build();
            
        return ResponseEntity.ok(response);
    }
    
    @PutMapping("/flights/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Flight> updateFlightStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        Flight flight = flightRepository.findById(id).orElseThrow(() -> new RuntimeException("Flight not found"));
        if (request.containsKey("gateNumber")) {
            flight.setGateNumber(request.get("gateNumber"));
        }
        if (request.containsKey("status")) {
            flight.setStatus(FlightStatus.valueOf(request.get("status")));
        }
        flightRepository.save(flight);
        return ResponseEntity.ok(flight);
    }
}
