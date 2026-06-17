package com.financeos.api.common.exception;

import com.financeos.api.common.dto.ApiResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ApiResponse<Map<String, String>>> handleBusinessException(BusinessException ex) {
        Map<String, String> errorDetails = Map.of(
                "code", ex.getErrorCode().getCode(),
                "message", ex.getMessage()
        );
        return ResponseEntity
                .status(ex.getErrorCode().getHttpStatus())
                .body(buildErrorResponse(ex.getMessage(), errorDetails));
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ApiResponse<Map<String, String>>> handleAccessDenied(AccessDeniedException ex) {
        return ResponseEntity
                .status(ErrorCode.FORBIDDEN.getHttpStatus())
                .body(buildErrorResponse(
                        ErrorCode.FORBIDDEN.getDefaultMessage(),
                        Map.of("code", ErrorCode.FORBIDDEN.getCode())));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<Map<String, String>>> handleValidationException(
            MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();
        errors.put("code", ErrorCode.VALIDATION_ERROR.getCode());
        for (FieldError fieldError : ex.getBindingResult().getFieldErrors()) {
            errors.put(fieldError.getField(), fieldError.getDefaultMessage());
        }
        return ResponseEntity
                .badRequest()
                .body(buildErrorResponse(ErrorCode.VALIDATION_ERROR.getDefaultMessage(), errors));
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<ApiResponse<Map<String, String>>> handleTypeMismatch(
            MethodArgumentTypeMismatchException ex) {
        return ResponseEntity
                .badRequest()
                .body(buildErrorResponse(
                        ErrorCode.VALIDATION_ERROR.getDefaultMessage(),
                        Map.of(
                                "code", ErrorCode.VALIDATION_ERROR.getCode(),
                                "field", ex.getName())));
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiResponse<Map<String, String>>> handleUnreadableMessage(
            HttpMessageNotReadableException ex) {
        return ResponseEntity
                .badRequest()
                .body(buildErrorResponse(
                        ErrorCode.VALIDATION_ERROR.getDefaultMessage(),
                        Map.of("code", ErrorCode.VALIDATION_ERROR.getCode())));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Map<String, String>>> handleGenericException(Exception ex) {
        log.error("Unhandled exception", ex);
        return ResponseEntity
                .status(ErrorCode.INTERNAL_ERROR.getHttpStatus())
                .body(buildErrorResponse(
                        ErrorCode.INTERNAL_ERROR.getDefaultMessage(),
                        Map.of("code", ErrorCode.INTERNAL_ERROR.getCode())));
    }

    private static <T> ApiResponse<T> buildErrorResponse(String message, T data) {
        return ApiResponse.<T>builder()
                .success(false)
                .message(message)
                .data(data)
                .timestamp(Instant.now())
                .build();
    }
}
