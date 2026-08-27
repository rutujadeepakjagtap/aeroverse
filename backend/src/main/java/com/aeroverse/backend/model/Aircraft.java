package com.aeroverse.backend.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "aircraft")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Aircraft {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String model; // e.g. Boeing 777-300ER
    
    @Column(nullable = false, unique = true)
    private String registrationNumber; // e.g. A6-EGF
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "airline_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Airline airline;
    
    private Integer economySeats;
    private Integer businessSeats;
    private Integer firstClassSeats;
    
    public Integer getTotalSeats() {
        return (economySeats != null ? economySeats : 0) +
               (businessSeats != null ? businessSeats : 0) +
               (firstClassSeats != null ? firstClassSeats : 0);
    }
}
