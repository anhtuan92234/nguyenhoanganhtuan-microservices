package com.example.billing_service.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.QueueBuilder;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.beans.factory.annotation.Qualifier;

@Configuration
public class BillingRabbitMQConfig {
    public static final String EXCHANGE_NAME = "rental.events.exchange";
    public static final String QUEUE_NAME = "billing.contract.created.queue";
    public static final String ROUTING_KEY = "contract.created";
    public static final String DLX_NAME = "rental.events.dlx";
    public static final String DLQ_NAME = "billing.contract.created.dlq";
    public static final String DLQ_ROUTING_KEY = "contract.created.failed";
    public static final String PAYMENT_ROUTING_KEY = "invoice.paid";
    public static final String INVOICE_REMINDER_ROUTING_KEY = "invoice.reminder";

    @Bean
    public TopicExchange rentalEventsExchange() {
        return new TopicExchange(EXCHANGE_NAME, true, false);
    }

    @Bean
    public Queue billingContractCreatedQueue() {
        return QueueBuilder.durable(QUEUE_NAME)
        .withArgument("x-dead-letter-exchange", DLX_NAME)
        .withArgument("x-dead-letter-routing-key", DLQ_ROUTING_KEY)
        .build();
    }

    @Bean
    public TopicExchange rentalDeadLetterExchange() {
        return new TopicExchange(DLX_NAME, true, false);
    }

    @Bean
    public Queue billingContractCreatedDlq() {
        return QueueBuilder.durable(DLQ_NAME).build();
    }

    @Bean
    public Binding contractCreatedBinding(@Qualifier("billingContractCreatedQueue") Queue queue,
    @Qualifier("rentalEventsExchange") TopicExchange exchange) {
        return BindingBuilder
        .bind(queue)
        .to(exchange)
        .with(ROUTING_KEY);
    }

    @Bean
    public Binding contractCreatedDlqBinding(@Qualifier("billingContractCreatedDlq") Queue queue,
    @Qualifier("rentalDeadLetterExchange") TopicExchange exchange) {
        return BindingBuilder
        .bind(queue)
        .to(exchange)
        .with(DLQ_ROUTING_KEY);
    }

    @Bean
    public MessageConverter jsonMessageConverter() {
        return new JacksonJsonMessageConverter();
    }
}