package com.aeroverse.backend.config;

import com.aeroverse.backend.model.*;
import com.aeroverse.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final AirportRepository airportRepository;
    private final AirlineRepository airlineRepository;
    private final AircraftRepository aircraftRepository;
    private final FlightRepository flightRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.findByEmail("admin@aeroverse.com").isEmpty()) {
            userRepository.save(User.builder()
                    .email("admin@aeroverse.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .build());
        }

        if (airportRepository.count() == 0) {
            Airport dxb = airportRepository.save(new Airport(null, "DXB", "Dubai International", "Dubai", "UAE"));
            Airport jfk = airportRepository.save(new Airport(null, "JFK", "John F. Kennedy", "New York", "USA"));
            Airport lhr = airportRepository.save(new Airport(null, "LHR", "London Heathrow", "London", "UK"));
            Airport sin = airportRepository.save(new Airport(null, "SIN", "Changi Airport", "Singapore", "Singapore"));

            Airline emirates = airlineRepository.save(new Airline(null, "EK", "Emirates", "https://upload.wikimedia.org/wikipedia/commons/d/d0/Emirates_logo.svg"));
            Airline qatar = airlineRepository.save(new Airline(null, "QR", "Qatar Airways", "https://upload.wikimedia.org/wikipedia/en/9/9b/Qatar_Airways_Logo.svg"));

            Aircraft a380 = aircraftRepository.save(new Aircraft(null, "Airbus A380", "A6-EVS", emirates, 427, 76, 14));
            Aircraft b777 = aircraftRepository.save(new Aircraft(null, "Boeing 777-300ER", "A7-BAA", qatar, 312, 42, 0));

            LocalDateTime now = LocalDateTime.now();

            flightRepository.save(new Flight(null, "EK201", emirates, dxb, jfk, a380, 
                    now.plusDays(1).withHour(8).withMinute(0), now.plusDays(1).withHour(14).withMinute(0), 
                    850.0, 3200.0, 7500.0, "A12", FlightStatus.SCHEDULED));

            flightRepository.save(new Flight(null, "EK007", emirates, dxb, lhr, a380, 
                    now.plusDays(2).withHour(2).withMinute(30), now.plusDays(2).withHour(7).withMinute(15), 
                    600.0, 2500.0, 5000.0, "B4", FlightStatus.SCHEDULED));

            flightRepository.save(new Flight(null, "QR001", qatar, lhr, sin, b777, 
                    now.plusDays(1).withHour(21).withMinute(0), now.plusDays(2).withHour(17).withMinute(30), 
                    750.0, 3000.0, null, "C1", FlightStatus.SCHEDULED));
                    
            flightRepository.save(new Flight(null, "EK202", emirates, jfk, dxb, a380, 
                    now.plusDays(3).withHour(22).withMinute(0), now.plusDays(4).withHour(19).withMinute(0), 
                    850.0, 3200.0, 7500.0, "D7", FlightStatus.SCHEDULED));
        }
    }
}
