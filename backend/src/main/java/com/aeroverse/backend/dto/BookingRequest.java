package com.aeroverse.backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class BookingRequest {
    private Long flightId;
    private List<String> selectedSeats; // e.g., ["1A", "1B"]
    private String passengerName;
    private String passengerEmail;
    private String passengerPassport;
    private Integer baggageCount;
    private String mealPreference;
    private String seatClass;
}
