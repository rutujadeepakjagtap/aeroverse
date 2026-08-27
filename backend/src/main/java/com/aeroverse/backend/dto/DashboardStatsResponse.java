package com.aeroverse.backend.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardStatsResponse {
    private int totalFlights;
    private int upcomingFlights;
    private int milesFlown;
    private double totalSpent;
    private String frequentFlyerTier;
    private Integer milesToNextTier;
}
