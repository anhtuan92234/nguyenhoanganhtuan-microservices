package com.example.contract_service.service;

import com.example.contract_service.client.RoomClient;
import com.example.contract_service.dto.ContractCreatedEvent;
import com.example.contract_service.dto.ContractOccupantRequest;
import com.example.contract_service.dto.ContractRequest;
import com.example.contract_service.dto.ContractResponse;
import com.example.contract_service.entity.ContractTenant;
import com.example.contract_service.entity.RentalContract;
import com.example.contract_service.exception.ResourceNotFoundException;
import com.example.contract_service.messaging.ContractEventProducer;
import com.example.contract_service.repository.ContractTenantRepository;
import com.example.contract_service.repository.RentalContractRepository;
import com.example.contract_service.client.TenantClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class RentalContractService {
    private final RentalContractRepository repository;
    private final ContractTenantRepository tenantRepository;
    private final RoomClient roomClient;
    private final ContractEventProducer contractEventProducer;
    private final TenantClient tenantClient;

    public RentalContractService(
        RentalContractRepository repository,
        ContractTenantRepository tenantRepository,
        RoomClient roomClient,
        TenantClient tenantClient,
        ContractEventProducer contractEventProducer) {
            this.repository = repository;
            this.tenantRepository = tenantRepository;
            this.roomClient = roomClient;
            this.tenantClient = tenantClient;
            this.contractEventProducer = contractEventProducer;
        }
        
    public List<RentalContract> getAll() {
        return repository.findAll();
    }

    public RentalContract getById(Long id) {
        return repository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy hợp đồng với ID: " + id));
    }

    public List<RentalContract> getByStatus(String status) {
        return repository.findByStatus(status);
    }

    // Gọi sang room-service qua RestClient để lấy thông tin phòng
    public RoomClient.RoomInfo getRoom(Long roomId) {
        return roomClient.getRoomById(roomId);
    }

    // Tạo hợp đồng cơ bản
    public RentalContract create(RentalContract contract) {
        validateDates(contract);
        if (contract.getStatus() == null || contract.getStatus().isBlank()) {
            contract.setStatus("ACTIVE");
        }
        return repository.save(contract);
    }

    // Cập nhật hợp đồng
    public RentalContract update(Long id, RentalContract data) {
        validateDates(data);
        RentalContract existing = getById(id);

        existing.setContractCode(data.getContractCode());
        existing.setRoomId(data.getRoomId());
        existing.setPrimaryTenantId(data.getPrimaryTenantId());
        existing.setStartDate(data.getStartDate());
        existing.setEndDate(data.getEndDate());
        existing.setMonthlyRent(data.getMonthlyRent());
        existing.setDepositAmount(data.getDepositAmount());
        existing.setNotes(data.getNotes());

        if (data.getStatus() != null && !data.getStatus().isBlank()) {
            existing.setStatus(data.getStatus());
        }
        return repository.save(existing);
    }

    // Xóa hợp đồng
    public void delete(Long id) {
        RentalContract existing = getById(id);
        repository.delete(existing);
    }

    // Nghiệp vụ tạo hợp đồng: RestClient kiểm tra phòng -> lưu hợp đồng & người ở -> publish RabbitMQ event
    @Transactional
    public ContractResponse createContract(ContractRequest request) {
        if (request.endDate().isBefore(request.startDate())) {
            throw new IllegalArgumentException("Ngày kết thúc hợp đồng không được nhỏ hơn ngày bắt đầu");
        }

        // 1. Gọi đồng bộ Room Service qua RestClient
        RoomClient.RoomInfo room = roomClient.getRoomById(request.roomId());
        if (room == null) {
            throw new ResourceNotFoundException("Không tìm thấy phòng với ID: " + request.roomId());
        }

        // 2. Kiểm tra tình trạng phòng
        if (!"AVAILABLE".equalsIgnoreCase(room.status())) {
            throw new IllegalArgumentException("Phòng " + room.roomNumber()
            + " hiện không khả dụng (trạng thái: " + room.status() + ")");
        }

        // Kiểm tra khách thuê chính
        TenantClient.TenantInfo primaryTenant = tenantClient.getTenantById(request.primaryTenantId());
        if (!"ACTIVE".equalsIgnoreCase(primaryTenant.status())) {
            throw new IllegalArgumentException("Khách thuê chính không ở trạng thái ACTIVE");
        }
        
        // Kiểm tra toàn bộ người ở trong hợp đồng (nếu có truyền danh sách)
        if (request.occupants() != null) {
            for (ContractOccupantRequest occupant : request.occupants()) {
                if (occupant.tenantId() != null) {
                    TenantClient.TenantInfo tenant = tenantClient.getTenantById(occupant.tenantId());
                    if (!"ACTIVE".equalsIgnoreCase(tenant.status())) {
                        throw new IllegalArgumentException("Khách thuê " + tenant.fullName() + " không ở trạng thái ACTIVE");
                    }
                }
            }
        }

        // 3. Lấy giá thuê, tiền đặt cọc và tính tổng tiền thuê theo số tháng
        BigDecimal monthlyRent = room.monthlyPrice();
        BigDecimal depositAmount = request.depositAmount() != null ? request.depositAmount() : room.depositAmount();

        long months = ChronoUnit.MONTHS.between(
            request.startDate().withDayOfMonth(1),
            request.endDate().withDayOfMonth(1)
        );
        if (months < 1) {
            months = 1;
        }

        BigDecimal totalAmount = monthlyRent.multiply(BigDecimal.valueOf(months));

        Long resolvedPrimaryTenantId = request.primaryTenantId();
        if (resolvedPrimaryTenantId == null && request.occupants() != null && !request.occupants().isEmpty()) {
            resolvedPrimaryTenantId = request.occupants().stream()
            .filter(occ -> Boolean.TRUE.equals(occ.isPrimaryHolder()))
            .map(ContractOccupantRequest::tenantId)
            .findFirst()
            .orElse(request.occupants().get(0).tenantId());
        }

        // 4. Khởi tạo và lưu hợp đồng
        RentalContract contract = new RentalContract();
        contract.setContractCode(request.contractCode());
        contract.setRoomId(room.id());
        contract.setPrimaryTenantId(resolvedPrimaryTenantId);
        contract.setStartDate(request.startDate());
        contract.setEndDate(request.endDate());
        contract.setMonthlyRent(monthlyRent);
        contract.setDepositAmount(depositAmount);
        contract.setTotalAmount(totalAmount);
        contract.setStatus("ACTIVE");
        contract.setNotes(request.notes());

        RentalContract savedContract = repository.save(contract);
        // Cập nhật trạng thái phòng sau khi tạo hợp đồng
        roomClient.updateRoomStatus(room.id(), "RENTED");

        // 5. Lưu danh sách người ở trong hợp đồng
        if (request.occupants() != null) {
            for (ContractOccupantRequest occReq : request.occupants()) {
                ContractTenant occupant = new ContractTenant();
                occupant.setContract(savedContract);
                occupant.setTenantId(occReq.tenantId());
                occupant.setFullName(occReq.fullName());
                occupant.setIdCardNumber(occReq.idCardNumber());
                boolean isPrimary = occReq.isPrimaryHolder() != null 
                    ? occReq.isPrimaryHolder()
                    : (occReq.tenantId() != null && occReq.tenantId().equals(resolvedPrimaryTenantId));
                occupant.setIsPrimaryHolder(isPrimary);
                occupant.setJoinedDate(occReq.joinedDate() != null ? occReq.joinedDate() : request.startDate());

                tenantRepository.save(occupant);
            }
        }

        // 6. Publish sự kiện contract.created bất đồng bộ sang RabbitMQ cho billing-service
        ContractCreatedEvent event = new ContractCreatedEvent(
                savedContract.getId(),
                savedContract.getContractCode(),
                room.id(),
                room.roomNumber(),
                savedContract.getPrimaryTenantId(),
                savedContract.getMonthlyRent(),
                savedContract.getDepositAmount(),
                savedContract.getStartDate(),
                savedContract.getEndDate()
        );
        contractEventProducer.publishContractCreated(event);

        // 7. Trả về ContractResponse đủ 13 trường
        return new ContractResponse(
            savedContract.getId(),
            savedContract.getContractCode(),
            room.id(),
            room.roomNumber(),
            room.buildingName(),
            savedContract.getPrimaryTenantId(),
            savedContract.getStartDate(),
            savedContract.getEndDate(),
            savedContract.getMonthlyRent(),
            savedContract.getDepositAmount(),
            savedContract.getTotalAmount(),
            savedContract.getStatus(),
            savedContract.getNotes()
        );
    }

    // Kiểm tra ngày hợp đồng
    private void validateDates(RentalContract contract) {
        if (contract.getStartDate() != null
        && contract.getEndDate() != null
        && contract.getEndDate().isBefore(contract.getStartDate())) {
            throw new IllegalArgumentException("Ngày kết thúc hợp đồng không được nhỏ hơn ngày bắt đầu");
        }
    }
}