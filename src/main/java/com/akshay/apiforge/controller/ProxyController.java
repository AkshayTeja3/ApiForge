package com.akshay.apiforge.controller;

import com.akshay.apiforge.dto.ApiRequest;
import com.akshay.apiforge.entity.RequestHistory;
import com.akshay.apiforge.repository.RequestHistoryRepository;
import com.akshay.apiforge.service.ProxyService;

import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class ProxyController {

    private final ProxyService proxyService;
    private final RequestHistoryRepository repository;

    public ProxyController(ProxyService proxyService,
                           RequestHistoryRepository repository) {
        this.proxyService = proxyService;
        this.repository = repository;
    }

    @PostMapping("/request")
    public String sendRequest(@RequestBody ApiRequest request) throws Exception {
        return proxyService.sendRequest(request);
    }

    @GetMapping("/history")
    public List<RequestHistory> getHistory() {
        return repository.findAll(Sort.by(Sort.Direction.DESC, "timestamp"));
    }
}