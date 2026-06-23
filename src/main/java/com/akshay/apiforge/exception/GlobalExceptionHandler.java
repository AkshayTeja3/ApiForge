package com.akshay.apiforge.exception;

import com.akshay.apiforge.dto.ErrorResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.io.IOException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // 1. Catch bad inputs or invalid methods (e.g., passing a completely malformed URL text)
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ErrorResponse> handleBadRequest(IllegalArgumentException ex) {
        ErrorResponse error = new ErrorResponse(
                "Bad Request",
                ex.getMessage(),
                HttpStatus.BAD_REQUEST.value()
        );
        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
    }

    // 2. Catch network connectivity issues (e.g., target domain doesn't exist or is offline)
    @ExceptionHandler(IOException.class)
    public ResponseEntity<ErrorResponse> handleNetworkError(IOException ex) {
        ErrorResponse error = new ErrorResponse(
                "Target Gateway Error",
                "Failed to communicate with the target server. Please check the URL or host connectivity.",
                HttpStatus.BAD_GATEWAY.value()
        );
        return new ResponseEntity<>(error, HttpStatus.BAD_GATEWAY);
    }

    // 3. Fallback for any other unexpected runtime exceptions
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericError(Exception ex) {
        ErrorResponse error = new ErrorResponse(
                "Internal Proxy Error",
                ex.getMessage(),
                HttpStatus.INTERNAL_SERVER_ERROR.value()
        );
        return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}