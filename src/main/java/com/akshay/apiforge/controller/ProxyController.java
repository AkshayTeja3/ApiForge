package com.akshay.apiforge.controller;

import com.akshay.apiforge.dto.ApiRequest;
import com.akshay.apiforge.entity.RequestHistory;
import com.akshay.apiforge.service.HistoryService;
import com.akshay.apiforge.service.ProxyService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class ProxyController {

    private final ProxyService proxyService;
    private final HistoryService historyService; // 🚀 Swap out repository for our service layer

    public ProxyController(ProxyService proxyService, HistoryService historyService) {
        this.proxyService = proxyService;
        this.historyService = historyService;
    }

    @PostMapping("/send")
    public ResponseEntity<String> sendRequest(@RequestBody ApiRequest request) throws Exception {
        String result = proxyService.sendRequest(request);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/history")
    public List<RequestHistory> getHistory() {
        // 🚀 Clean separation of concerns!
        return historyService.getAllHistorySortedByTimestamp();
    }
}