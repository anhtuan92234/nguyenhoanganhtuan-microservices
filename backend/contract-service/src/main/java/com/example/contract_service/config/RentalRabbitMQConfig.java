package com.example.contract_service.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.QueueBuilder;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.amqp.rabbit.config.SimpleRabbitListenerContainerFactory;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RentalRabbitMQConfig {
    public static final String EXCHANGE_NAME = "rental.events.exchange";
    public static final String QUEUE_NAME = "billing.contract.created.queue";
    public static final String ROUTING_KEY = "contract.created";
    public static final String TERMINATED_QUEUE_NAME = "billing.contract.terminated.queue";
    public static final String TERMINATED_ROUTING_KEY = "contract.terminated";
    public static final String PAYMENT_QUEUE = "contract.payment.completed.queue";
    public static final String PAYMENT_ROUTING_KEY = "invoice.paid";
    public static final String EXPIRING_ROUTING_KEY = "contract.expiring";

    // EXCHANGE
    @Bean
    public TopicExchange rentalEventsExchange() {
        return new TopicExchange(EXCHANGE_NAME, true, false);
    }

    // QUEUE: Tạo hợp đồng
    @Bean
    public Queue billingContractCreatedQueue() {
        // Phải GIỐNG HỆT khai báo ở billing-service (có dead-letter), nếu khác RabbitMQ báo PRECONDITION_FAILED
        return QueueBuilder.durable(QUEUE_NAME)
                .withArgument("x-dead-letter-exchange", "rental.events.dlx")
                .withArgument("x-dead-letter-routing-key", "contract.created.failed")
                .build();
    }

    // QUEUE: Kết thúc hợp đồng
    @Bean
    public Queue billingContractTerminatedQueue() {
        return new Queue(TERMINATED_QUEUE_NAME, true);
    }

    // QUEUE: Thanh toán hóa đơn
    @Bean
    public Queue paymentCompletedQueue() {
        return new Queue(PAYMENT_QUEUE, true);
    }

    // BINDING: Tạo hợp đồng
    @Bean
    public Binding contractCreatedBinding(@Qualifier("billingContractCreatedQueue") Queue queue,
    @Qualifier("rentalEventsExchange") TopicExchange exchange) {
        return BindingBuilder.bind(queue)
        .to(exchange)
        .with(ROUTING_KEY);
    }

    // BINDING: Kết thúc hợp đồng
    @Bean
    public Binding contractTerminatedBinding(@Qualifier("billingContractTerminatedQueue") Queue queue,
    @Qualifier("rentalEventsExchange") TopicExchange exchange) {
        return BindingBuilder.bind(queue)
        .to(exchange)
        .with(TERMINATED_ROUTING_KEY);
    }

    // BINDING: Thanh toán hóa đơn
    @Bean
    public Binding paymentCompletedBinding(@Qualifier("paymentCompletedQueue") Queue queue,
    @Qualifier("rentalEventsExchange") TopicExchange exchange) {
        return BindingBuilder
        .bind(queue).to(exchange)
        .with(PAYMENT_ROUTING_KEY);
    }

    // JSON MESSAGE CONVERTER
    @Bean
    public JacksonJsonMessageConverter jacksonJsonMessageConverter() {
        return new JacksonJsonMessageConverter();
    }

    // RABBITMQ LISTENER FACTORY
    @Bean
    public SimpleRabbitListenerContainerFactory rabbitListenerContainerFactory(ConnectionFactory connectionFactory,
        JacksonJsonMessageConverter converter) {
            SimpleRabbitListenerContainerFactory factory = new SimpleRabbitListenerContainerFactory();
            factory.setConnectionFactory(connectionFactory);
            factory.setMessageConverter(converter);
            return factory;
    }
}