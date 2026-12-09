package com.electromart.controller;

import com.electromart.dto.ApiResponse;
import com.electromart.dto.PlaceOrderRequest;
import com.electromart.service.OrderService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller for order placement and "My Orders" retrieval.
 * Base URL: http://localhost:8080/api/orders
 */
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private static final Logger log = LoggerFactory.getLogger(OrderController.class);
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    /**
     * POST /api/orders
     * Validates delivery + payment + item details and creates a new order.
     */
    @PostMapping
    public ResponseEntity<ApiResponse> placeOrder(@RequestBody PlaceOrderRequest request) {
        log.info("Order placement request for email: {}", request != null ? request.getEmail() : "null");
        ApiResponse response = orderService.placeOrder(request);
        return response.isSuccess()
                ? ResponseEntity.ok(response)
                : ResponseEntity.badRequest().body(response);
    }

    /**
     * GET /api/orders?userId=...&email=...
     * Returns all orders belonging to the user, sorted newest first.
     */
    @GetMapping
    public ResponseEntity<ApiResponse> getOrders(
            @RequestParam(required = false) Integer userId,
            @RequestParam(required = false) String email) {
        log.info("Fetching orders for userId={} email={}", userId, email);
        ApiResponse response = orderService.getUserOrders(userId, email);
        return response.isSuccess()
                ? ResponseEntity.ok(response)
                : ResponseEntity.badRequest().body(response);
    }

    /**
     * GET /api/orders/all
     * Returns all users' orders sorted newest first.
     */
    @GetMapping("/all")
    public ResponseEntity<ApiResponse> getAllOrders() {
        log.info("Fetching all user orders");
        return ResponseEntity.ok(orderService.getAllOrders());
    }
}
