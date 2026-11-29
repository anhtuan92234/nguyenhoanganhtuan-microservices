package com.example.room_service.service;

import com.example.room_service.dto.BuildingRequest;
import com.example.room_service.dto.BuildingResponse;
import com.example.room_service.entity.Building;
import com.example.room_service.exception.ResourceNotFoundException;
import com.example.room_service.repository.BuildingRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BuildingService {

    private final BuildingRepository repository;

    public BuildingService(BuildingRepository repository) {
        this.repository = repository;
    }

    private BuildingResponse toResponse(Building b) {
        return new BuildingResponse(b.getId(), b.getName(), b.getAddress(), b.getDescription(), b.getStatus());
    }

    public List<BuildingResponse> getAll() {
        return repository.findAll().stream().map(this::toResponse).toList();
    }

    public BuildingResponse getById(Long id) {
        Building b = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khu trọ với ID: " + id));
        return toResponse(b);
    }

    public BuildingResponse create(BuildingRequest req) {
        Building b = new Building();
        b.setName(req.name());
        b.setAddress(req.address());
        b.setDescription(req.description());
        b.setStatus(req.status() != null && !req.status().isBlank() ? req.status() : "ACTIVE");
        return toResponse(repository.save(b));
    }

    public BuildingResponse update(Long id, BuildingRequest req) {
        Building b = repository.findById(id)  .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khu trọ với ID: " + id));
        b.setName(req.name());
        b.setAddress(req.address());
        b.setDescription(req.description());
        if (req.status() != null && !req.status().isBlank()) {
            b.setStatus(req.status());
        }
        return toResponse(repository.save(b));
    }

    public void delete(Long id) {
        Building b = repository.findById(id) .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khu trọ với ID: " + id));
        repository.delete(b);
    }
}