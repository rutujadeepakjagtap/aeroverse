package com.aeroverse.backend.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "airlines")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Airline {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true, length = 2)
    private String iataCode; // e.g. AA, EK, QR
    
    @Column(nullable = false)
    private String name;
    
    private String logoUrl;
}
