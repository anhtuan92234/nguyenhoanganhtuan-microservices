package com.example.tenant_service.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.QueueBuilder;
import org.springframework.amqp.rabbit.config.SimpleRabbitListenerContainerFactory;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.amqp.rabbit.annotation.EnableRabbit;

@Configuration
@EnableRabbit
public class TenantRabbitMQConfig {
    public static final String EXCHANGE_NAME = "rental.events.exchange";
    public static final String INVOICE_REMINDER_QUEUE = "tenant.invoice.reminder.queue";
    public static final String CONTRACT_EXPIRING_QUEUE = "tenant.contract.expiring.queue";
    public static final String INVOICE_REMINDER_ROUTING_KEY = "invoice.reminder";
    public static final String CONTRACT_EXPIRING_ROUTING_KEY = "contract.expiring";

    @Bean
    public TopicExchange rentalExchange() {
        return new TopicExchange(EXCHANGE_NAME, true, false);
    }

    // Queue nhận thông báo hóa đơn
    @Bean
    public Queue invoiceReminderQueue() {
        return QueueBuilder.durable(INVOICE_REMINDER_QUEUE).build();
    }

    // Queue nhận thông báo hợp đồng sắp hết hạn
    @Bean
    public Queue contractExpiringQueue() {
        return QueueBuilder.durable(CONTRACT_EXPIRING_QUEUE).build();
    }

    @Bean
    public Binding invoiceReminderBinding() {
        return BindingBuilder
        .bind(invoiceReminderQueue())
        .to(rentalExchange())
        .with(INVOICE_REMINDER_ROUTING_KEY);
    }

    @Bean
    public Binding contractExpiringBinding() {
        return BindingBuilder
        .bind(contractExpiringQueue())
        .to(rentalExchange())
        .with(CONTRACT_EXPIRING_ROUTING_KEY);
    }

    // Chuyển đổi JSON thành DTO
    @Bean
    public MessageConverter messageConverter() {
        return new JacksonJsonMessageConverter();
    }

    @Bean
    public SimpleRabbitListenerContainerFactory rabbitListenerContainerFactory(ConnectionFactory connectionFactory,
        MessageConverter messageConverter) {
            SimpleRabbitListenerContainerFactory factory = new SimpleRabbitListenerContainerFactory();
            factory.setConnectionFactory(connectionFactory);
            factory.setMessageConverter(messageConverter);
            factory.setConcurrentConsumers(1);
            factory.setMaxConcurrentConsumers(3);
            return factory;
    }
}
