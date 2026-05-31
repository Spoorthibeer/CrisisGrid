package com.crisisgrid.model;

import java.time.LocalDateTime;
import java.util.UUID;

public class SosRequest {
    
    private String id;
    private String name;
    private String location;
    private String urgencyLevel; // High, Medium, Low
    private String resourceNeeded; // Medical, Evacuation, Supplies
    private String status; // Pending, Dispatched (En Route), Rescued
    private LocalDateTime timestamp;

    public SosRequest() {
        this.id = UUID.randomUUID().toString();
        this.status = "Pending";
        this.timestamp = LocalDateTime.now();
    }

    public SosRequest(String name, String location, String urgencyLevel, String resourceNeeded) {
        this();
        this.name = name;
        this.location = location;
        this.urgencyLevel = urgencyLevel;
        this.resourceNeeded = resourceNeeded;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getUrgencyLevel() { return urgencyLevel; }
    public void setUrgencyLevel(String urgencyLevel) { this.urgencyLevel = urgencyLevel; }
    public String getResourceNeeded() { return resourceNeeded; }
    public void setResourceNeeded(String resourceNeeded) { this.resourceNeeded = resourceNeeded; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}
