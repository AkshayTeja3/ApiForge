package com.akshay.apiforge.service;

import com.akshay.apiforge.dto.ApiRequest;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

@Service
public class ProxyService {

    private final HttpClient client;
    private final HistoryService historyService; // 🚀 Swap Repository for HistoryService

    // Inject historyService directly via constructor
    public ProxyService(HistoryService historyService) {
        this.client = HttpClient.newHttpClient();
        this.historyService = historyService;
    }

    public String sendRequest(ApiRequest request) throws Exception {

        HttpRequest.Builder builder = HttpRequest.newBuilder()
                .uri(URI.create(request.getUrl()));

        if (request.getHeaders() != null) {
            request.getHeaders().forEach(builder::header);
        }

        String method = request.getMethod().toUpperCase();

        switch (method) {
            case "GET":
                builder.GET();
                break;
            case "POST":
                builder.POST(HttpRequest.BodyPublishers.ofString(
                        request.getBody() != null ? request.getBody() : ""
                ));
                break;
            case "PUT":
                builder.PUT(HttpRequest.BodyPublishers.ofString(
                        request.getBody() != null ? request.getBody() : ""
                ));
                break;
            case "DELETE":
                builder.DELETE();
                break;
            case "PATCH":
                builder.method("PATCH", HttpRequest.BodyPublishers.ofString(
                        request.getBody() != null ? request.getBody() : ""
                ));
                break;
            default:
                throw new IllegalArgumentException("Unsupported HTTP method: " + method);
        }

        HttpRequest httpRequest = builder.build();

        HttpResponse<String> response = client.send(
                httpRequest,
                HttpResponse.BodyHandlers.ofString()
        );

        // 🚀 Non-blocking execution call handed directly to the background worker pool
        historyService.saveHistoryAsync(request, response);

        return response.body();
    }
}