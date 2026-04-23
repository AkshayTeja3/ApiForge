package com.akshay.apiforge.entity;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RequestHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String url;
    private String method;

    @Column(columnDefinition = "TEXT")
    private String body;

    private LocalDateTime timestamp;

    @Column(columnDefinition = "TEXT")
    private String response;

    private int statusCode;
}
