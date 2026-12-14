package com.example.contract_service.service;

import com.example.contract_service.dto.ContractExpiringEvent;
import com.example.contract_service.entity.RentalContract;
import com.example.contract_service.messaging.ContractExpiringProducer;
import com.example.contract_service.repository.RentalContractRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class ContractExpiringScheduler {
    private static final Logger log = LoggerFactory.getLogger(ContractExpiringScheduler.class);
    private final RentalContractRepository contractRepository;
    private final ContractExpiringProducer expiringProducer;

    public ContractExpiringScheduler(RentalContractRepository contractRepository,ContractExpiringProducer expiringProducer) {
        this.contractRepository = contractRepository;
        this.expiringProducer = expiringProducer;
    }

    // Chạy lúc 8 giờ sáng mỗi ngày
    @Scheduled(cron = "0 0 8 * * *",zone = "Asia/Ho_Chi_Minh")
    @Transactional
    public void checkExpiringContracts() {
        LocalDate today = LocalDate.now(ZoneId.of("Asia/Ho_Chi_Minh"));
        LocalDate limitDate = today.plusDays(7);

        log.info("Bắt đầu kiểm tra hợp đồng sắp hết hạn: {}", today);

        List<RentalContract> contracts = contractRepository.findByStatusIgnoreCaseAndEndDateBetween("ACTIVE",today,limitDate);
        int sentCount = 0;

        for (RentalContract contract : contracts) {
            if (contract.isExpiryReminderSent()) {
                continue;
            }
            long daysRemaining = ChronoUnit.DAYS.between(today,contract.getEndDate());

            ContractExpiringEvent event = new ContractExpiringEvent(
                contract.getId(),
                contract.getContractCode(),
                contract.getPrimaryTenantId(),
                contract.getRoomId(),
                contract.getEndDate(),
                daysRemaining,
                "Hợp đồng " + contract.getContractCode() + " sẽ hết hạn sau " + daysRemaining + " ngày."
            );
            expiringProducer.publishContractExpiring(event);

            contract.setExpiryReminderSent(true);
            contractRepository.save(contract);

            sentCount++;

            log.info("Đã gửi cảnh báo hợp đồng {} cho tenant {}",contract.getContractCode(),contract.getPrimaryTenantId());
        }
        log.info("Hoàn thành kiểm tra. Số cảnh báo đã gửi: {}",sentCount);
    }
}