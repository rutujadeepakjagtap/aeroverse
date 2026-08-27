package com.aeroverse.backend.repository;

import com.aeroverse.backend.model.Flight;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface FlightRepository extends JpaRepository<Flight, Long> {
    
    @Query("SELECT f FROM Flight f WHERE f.departureAirport.iataCode = :departureIata AND f.arrivalAirport.iataCode = :arrivalIata AND f.departureTime >= :startDate AND f.departureTime <= :endDate")
    List<Flight> searchFlights(@Param("departureIata") String departureIata, @Param("arrivalIata") String arrivalIata, @Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
}
