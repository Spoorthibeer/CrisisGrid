package com.crisisgrid.controller;

import com.crisisgrid.model.SosRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/sos")
public class SosController {

    private final List<SosRequest> requests = new ArrayList<>();

    // GET: Fetch all active SOS requests
    @GetMapping
    public List<SosRequest> getAllRequests() {
        return requests;
    }

    // POST: Create a new SOS Request
    @PostMapping
    public ResponseEntity<SosRequest> createRequest(@RequestBody SosRequest request) {
        if (request.getId() == null) {
            SosRequest newRequest = new SosRequest(request.getName(), request.getLocation(), request.getUrgencyLevel(), request.getResourceNeeded());
            requests.add(newRequest);
            return ResponseEntity.ok(newRequest);
        } else {
            // For deserialization where ID might be kept but we just want to add
            request.setStatus("Pending");
            request.setTimestamp(java.time.LocalDateTime.now());
            requests.add(request);
            return ResponseEntity.ok(request);
        }
    }

    // PUT: Dispatch Team (Update status)
    @PutMapping("/{id}/dispatch")
    public ResponseEntity<SosRequest> dispatchTeam(@PathVariable String id) {
        Optional<SosRequest> requestOpt = requests.stream().filter(r -> r.getId().equals(id)).findFirst();
        if (requestOpt.isPresent()) {
            SosRequest req = requestOpt.get();
            req.setStatus("Dispatched (En Route)");
            return ResponseEntity.ok(req);
        }
        return ResponseEntity.notFound().build();
    }

    // DELETE: Mark Rescued (Delete record)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> markRescued(@PathVariable String id) {
        boolean removed = requests.removeIf(r -> r.getId().equals(id));
        if (removed) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
