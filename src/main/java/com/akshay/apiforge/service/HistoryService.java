package com.akshay.apiforge.service;

import com.akshay.apiforge.dto.ApiRequest;
import com.akshay.apiforge.entity.RequestHistory;
import com.akshay.apiforge.repository.RequestHistoryRepository;
import org.springframework.data.domain.Sort;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.net.http.HttpResponse;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class HistoryService {

    private final RequestHistoryRepository repository;

    public HistoryService(RequestHistoryRepository repository) {
        this.repository = repository;
    }

    @Async
    public void saveHistoryAsync(ApiRequest request, HttpResponse<String> response) {
        RequestHistory history = new RequestHistory();
        history.setUrl(request.getUrl());
        history.setMethod(request.getMethod());
        history.setBody(request.getBody());
        history.setResponse(response.body());
        history.setStatusCode(response.statusCode());
        history.setTimestamp(LocalDateTime.now());

        repository.save(history);
    }

    // 🚀 NEW: Standard synchronous read method for the API UI layer
    public List<RequestHistory> getAllHistorySortedByTimestamp() {
        return repository.findAll(Sort.by(Sort.Direction.DESC, "timestamp"));
    }
}