package com.aeroverse.backend.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AdminStatsResponse {
    private double totalRevenue;
    private long totalBookings;
    private long activeFlights;
    private long totalUsers;
}
