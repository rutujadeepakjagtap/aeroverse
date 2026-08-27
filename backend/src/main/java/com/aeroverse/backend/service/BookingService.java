package com.aeroverse.backend.service;

import com.aeroverse.backend.dto.BookingRequest;
import com.aeroverse.backend.model.Booking;
import com.aeroverse.backend.model.BookingStatus;
import com.aeroverse.backend.model.Flight;
import com.aeroverse.backend.model.User;
import com.aeroverse.backend.repository.BookingRepository;
import com.aeroverse.backend.repository.FlightRepository;
import com.aeroverse.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final FlightRepository flightRepository;
    private final UserRepository userRepository;

    @Transactional
    public Booking createBooking(String userEmail, BookingRequest request) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Flight flight = flightRepository.findById(request.getFlightId())
                .orElseThrow(() -> new RuntimeException("Flight not found"));

        // Calculate total price based on seat count and economy price for now
        int seatCount = (request.getSelectedSeats() != null) ? request.getSelectedSeats().size() : 1;
        
        double seatPrice = flight.getEconomyPrice();
        if("BUSINESS".equalsIgnoreCase(request.getSeatClass())) {
            seatPrice *= 3;
        } else if ("FIRST".equalsIgnoreCase(request.getSeatClass())) {
            seatPrice *= 5;
        }
        
        Double totalPrice = (seatPrice * seatCount) + (request.getBaggageCount() != null ? request.getBaggageCount() * 50 : 0);
        String seatNumbers = (request.getSelectedSeats() != null) ? String.join(",", request.getSelectedSeats()) : "1A";
        String bookingReference = java.util.UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setFlight(flight);
        booking.setBookingDate(LocalDateTime.now());
        booking.setBookingReference(bookingReference);
        booking.setTotalPrice(totalPrice);
        booking.setStatus(BookingStatus.CONFIRMED); // Auto-confirm for prototype
        booking.setSeatNumbers(seatNumbers);
        booking.setBaggageCount(request.getBaggageCount());
        booking.setMealPreference(request.getMealPreference());
        booking.setSeatClass(request.getSeatClass());

        return bookingRepository.save(booking);
    }

    public java.util.List<Booking> getUserBookings(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return bookingRepository.findByUserIdOrderByBookingDateDesc(user.getId());
    }
}
