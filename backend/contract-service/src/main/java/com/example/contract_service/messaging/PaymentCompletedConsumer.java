package com.example.contract_service.messaging;

import com.example.contract_service.config.RentalRabbitMQConfig;
import com.example.contract_service.dto.PaymentCompletedEvent;
import com.example.contract_service.repository.RentalContractRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class PaymentCompletedConsumer {
    private static final Logger log = LoggerFactory.getLogger(PaymentCompletedConsumer.class);
    private final RentalContractRepository rentalContractRepository;

    public PaymentCompletedConsumer(RentalContractRepository rentalContractRepository) {
        this.rentalContractRepository = rentalContractRepository;
    }

    @RabbitListener(queues = RentalRabbitMQConfig.PAYMENT_QUEUE, containerFactory = "rabbitListenerContainerFactory")
    @Transactional
    public void receivePaymentCompleted(PaymentCompletedEvent event) {
        if (event == null || event.invoiceId() == null || event.contractId() == null) {
            throw new IllegalArgumentException("Sự kiện thanh toán không hợp lệ");
        }

        rentalContractRepository.findById(event.contractId()).ifPresentOrElse(
            contract -> log.info(
                "Đã ghi nhận thanh toán hóa đơn {} (ID: {}) cho hợp đồng {} (ID: {}, trạng thái HĐ: {}), số tiền: {}, thời điểm: {}",
                event.invoiceCode(),
                event.invoiceId(),
                event.contractCode(),
                event.contractId(),
                contract.getStatus(),
                event.amount(),
                event.paidAt()
            ),
            () -> log.warn("Nhận sự kiện thanh toán cho hóa đơn {} nhưng không tìm thấy hợp đồng ID: {}",
                            event.invoiceCode(),
                            event.contractId()
                        )
        );
    }
}