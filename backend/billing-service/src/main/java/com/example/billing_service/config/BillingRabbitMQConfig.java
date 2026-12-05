package com.example.billing_service.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.core.TopicExchange;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class BillingRabbitMQConfig {
    public static final String EXCHANGE_NAME = "rental.events.exchange";
    public static final String QUEUE_NAME = "billing.contract.created.queue";
    public static final String ROUTING_KEY = "contract.created";

    @Bean
    public TopicExchange rentalEventsExchange() {
        return new TopicExchange(EXCHANGE_NAME, true, false);
    }

    @Bean
    public Queue billingContractCreatedQueue() {
        return new Queue(QUEUE_NAME, true);
    }

    @Bean
    public Binding contractCreatedBinding(
            Queue billingContractCreatedQueue,
            TopicExchange rentalEventsExchange) {

        return BindingBuilder
                .bind(billingContractCreatedQueue)
                .to(rentalEventsExchange)
                .with(ROUTING_KEY);
    }

    @Bean
    public MessageConverter jsonMessageConverter() {
        return new JacksonJsonMessageConverter();
    }
}