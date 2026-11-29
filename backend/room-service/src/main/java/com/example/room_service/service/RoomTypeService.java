package com.example.room_service.service;

import com.example.room_service.dto.RoomTypeRequest;
import com.example.room_service.dto.RoomTypeResponse;
import com.example.room_service.entity.RoomType;
import com.example.room_service.exception.ResourceNotFoundException;
import com.example.room_service.repository.RoomTypeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomTypeService {
    private final RoomTypeRepository repository;

    public RoomTypeService(RoomTypeRepository repository) {
        this.repository = repository;
    }

    private RoomTypeResponse toResponse(RoomType roomType) {
        return new RoomTypeResponse(
                roomType.getId(),
                roomType.getName(),
                roomType.getAmenities(),
                roomType.getDescription()
        );
    }

    // Lấy danh sách loại phòng
    public List<RoomTypeResponse> getAll() {
        return repository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Lấy loại phòng theo ID
    public RoomTypeResponse getById(Long id) {
        RoomType roomType = repository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy loại phòng với ID: " + id));
        return toResponse(roomType);
    }

    // Thêm loại phòng
    public RoomTypeResponse create(RoomTypeRequest request) {
        RoomType roomType = new RoomType();
        roomType.setName(request.name());
        roomType.setAmenities(request.amenities());
        roomType.setDescription(request.description());
        return toResponse(repository.save(roomType));
    }

    // Cập nhật loại phòng
    public RoomTypeResponse update(Long id, RoomTypeRequest request) {
        RoomType roomType = repository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy loại phòng với ID: " + id));
        roomType.setName(request.name());
        roomType.setAmenities(request.amenities());
        roomType.setDescription(request.description());
        return toResponse(repository.save(roomType));
    }

    // Xóa loại phòng
    public void delete(Long id) {
        RoomType roomType = repository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy loại phòng với ID: " + id));
        repository.delete(roomType);
    }
}