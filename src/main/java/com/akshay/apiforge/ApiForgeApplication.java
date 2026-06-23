package com.akshay.apiforge;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync // 🚀 Enables Spring's background task execution framework
public class ApiForgeApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApiForgeApplication.class, args);
    }
}