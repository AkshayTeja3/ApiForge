package com.akshay.apiforge.service;

import com.akshay.apiforge.dto.ApiRequest;
import com.akshay.apiforge.entity.RequestHistory;
import com.akshay.apiforge.repository.RequestHistoryRepository;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.LocalDateTime;

@Service
public class ProxyService {

    private final HttpClient client;
    private final RequestHistoryRepository repository;

    // ✅ Constructor Injection (BEST PRACTICE)
    public ProxyService(RequestHistoryRepository repository) {
        this.client = HttpClient.newHttpClient();
        this.repository = repository;
    }

    public String sendRequest(ApiRequest request) throws Exception {

        HttpRequest.Builder builder = HttpRequest.newBuilder()
                .uri(URI.create(request.getUrl()));

        // ✅ Add headers if present
        if (request.getHeaders() != null) {
            request.getHeaders().forEach(builder::header);
        }

        String method = request.getMethod().toUpperCase();

        // ✅ Handle HTTP methods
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
                builder.method("PATCH",
                        HttpRequest.BodyPublishers.ofString(
                                request.getBody() != null ? request.getBody() : ""
                        ));
                break;

            default:
                throw new IllegalArgumentException("Unsupported HTTP method: " + method);
        }

        HttpRequest httpRequest = builder.build();

        // ✅ Send request
        HttpResponse<String> response = client.send(
                httpRequest,
                HttpResponse.BodyHandlers.ofString()
        );

        // ✅ Save history
        saveHistory(request, response);

        return response.body();
    }

    // 🔥 Clean helper method
    private void saveHistory(ApiRequest request, HttpResponse<String> response) {
        RequestHistory history = new RequestHistory();

        history.setUrl(request.getUrl());
        history.setMethod(request.getMethod());
        history.setBody(request.getBody());
        history.setResponse(response.body());        // optional but recommended
        history.setStatusCode(response.statusCode());
        history.setTimestamp(LocalDateTime.now());

        repository.save(history);
    }
}