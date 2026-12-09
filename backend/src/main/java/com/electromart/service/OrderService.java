package com.electromart.service;

import com.electromart.dto.ApiResponse;
import com.electromart.dto.OrderItemRequest;
import com.electromart.dto.PlaceOrderRequest;
import com.electromart.model.Order;
import com.electromart.model.OrderItem;
import com.electromart.model.User;
import com.electromart.repository.OrderRepository;
import com.electromart.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;
import java.util.regex.Pattern;

/**
 * Service handling order validation, persistence, and retrieval for "My Orders".
 */
@Service
public class OrderService {

    private static final Logger log = LoggerFactory.getLogger(OrderService.class);
    private static final Pattern MOBILE_PATTERN = Pattern.compile("^[0-9]{10}$");
    private static final Pattern PINCODE_PATTERN = Pattern.compile("^[0-9]{6}$");
    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;

    public OrderService(OrderRepository orderRepository, UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public ApiResponse placeOrder(PlaceOrderRequest request) {
        if (request == null) {
            return ApiResponse.error("Order details are required.");
        }

        String name = trimOrNull(request.getCustomerName());
        String mobile = trimOrNull(request.getMobileNumber());
        String email = trimOrNull(request.getEmail());
        String address = trimOrNull(request.getDeliveryAddress());
        String pincode = trimOrNull(request.getPincode());
        String paymentMethod = trimOrNull(request.getPaymentMethod());
        String couponCode = trimOrNull(request.getCouponCode());

        if (name == null || mobile == null || email == null || address == null || pincode == null || paymentMethod == null) {
            return ApiResponse.error("Please fill up data first! All required delivery and payment details must be filled.");
        }
        if (name.length() < 2) {
            return ApiResponse.error("Please enter your full name (at least 2 characters).");
        }
        if (!MOBILE_PATTERN.matcher(mobile).matches()) {
            return ApiResponse.error("Please enter a valid 10-digit mobile number.");
        }
        if (!EMAIL_PATTERN.matcher(email).matches()) {
            return ApiResponse.error("Please enter a valid email address.");
        }
        if (address.length() < 5) {
            return ApiResponse.error("Please enter a complete delivery address.");
        }
        if (!PINCODE_PATTERN.matcher(pincode).matches()) {
            return ApiResponse.error("Please enter a valid 6-digit pincode.");
        }
        if (request.getItems() == null || request.getItems().isEmpty()) {
            return ApiResponse.error("Your order must contain at least one product.");
        }

        Order order = new Order();
        order.setOrderCode("EM" + System.currentTimeMillis());

        Integer resolvedUserId = request.getUserId();
        if (resolvedUserId == null) {
            Optional<User> userOpt = userRepository.findByEmailIgnoreCase(email);
            if (userOpt.isPresent()) {
                resolvedUserId = userOpt.get().getId();
            }
        }
        order.setUserId(resolvedUserId);
        order.setCustomerName(name);
        order.setMobileNumber(mobile);
        order.setEmail(email.toLowerCase());
        order.setDeliveryAddress(address);
        order.setPincode(pincode);
        order.setCouponCode(couponCode);
        order.setPaymentMethod(paymentMethod);
        order.setStatus("Confirmed");

        BigDecimal totalAmount = BigDecimal.ZERO;

        for (OrderItemRequest itemReq : request.getItems()) {
            if (itemReq == null || itemReq.getProductId() == null || trimOrNull(itemReq.getProductName()) == null) {
                return ApiResponse.error("Invalid product item in order.");
            }
            if (itemReq.getQuantity() == null || itemReq.getQuantity() < 1) {
                return ApiResponse.error("Product quantity must be at least 1.");
            }
            if (itemReq.getUnitPrice() == null || itemReq.getUnitPrice().compareTo(BigDecimal.ZERO) <= 0) {
                return ApiResponse.error("Invalid product price in order.");
            }

            BigDecimal subtotal = itemReq.getUnitPrice().multiply(BigDecimal.valueOf(itemReq.getQuantity()));
            totalAmount = totalAmount.add(subtotal);

            OrderItem item = new OrderItem();
            item.setProductId(itemReq.getProductId());
            item.setProductName(itemReq.getProductName().trim());
            item.setBrand(trimOrNull(itemReq.getBrand()));
            item.setUnitPrice(itemReq.getUnitPrice());
            item.setQuantity(itemReq.getQuantity());
            item.setSubtotal(subtotal);
            order.addItem(item);
        }

        order.setTotalAmount(totalAmount);

        Order saved = orderRepository.save(order);
        log.info("Order placed: {} for {} (Total: {})", saved.getOrderCode(), saved.getEmail(), saved.getTotalAmount());

        return ApiResponse.ok("Order placed successfully!", buildOrderData(saved));
    }

    public ApiResponse getUserOrders(Integer userId, String email) {
        String cleanEmail = trimOrNull(email);

        if (userId == null && cleanEmail == null) {
            return ApiResponse.error("User ID or email is required to fetch orders.");
        }

        List<Order> orders;
        if (userId != null && cleanEmail != null) {
            orders = orderRepository.findByUserIdOrEmailIgnoreCaseOrderByCreatedAtDesc(userId, cleanEmail);
        } else if (userId != null) {
            orders = orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
        } else {
            orders = orderRepository.findByEmailIgnoreCaseOrderByCreatedAtDesc(cleanEmail);
        }

        List<Map<String, Object>> result = new ArrayList<>();
        for (Order order : orders) {
            result.add(buildOrderData(order));
        }

        return ApiResponse.ok("Orders fetched successfully.", result);
    }

    public ApiResponse getAllOrders() {
        List<Order> orders = orderRepository.findAllByOrderByCreatedAtDesc();
        List<Map<String, Object>> result = new ArrayList<>();
        for (Order order : orders) {
            result.add(buildOrderData(order));
        }
        return ApiResponse.ok("All user orders fetched successfully.", result);
    }

    private Map<String, Object> buildOrderData(Order order) {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("id", order.getId());
        map.put("orderCode", order.getOrderCode());
        map.put("userId", order.getUserId());
        map.put("customerName", order.getCustomerName());
        map.put("mobileNumber", order.getMobileNumber());
        map.put("email", order.getEmail());
        map.put("deliveryAddress", order.getDeliveryAddress());
        map.put("pincode", order.getPincode());
        map.put("couponCode", order.getCouponCode());
        map.put("paymentMethod", order.getPaymentMethod());
        map.put("totalAmount", order.getTotalAmount());
        map.put("status", order.getStatus());
        map.put("createdAt", order.getCreatedAt() != null ? order.getCreatedAt().toString() : null);

        List<Map<String, Object>> itemList = new ArrayList<>();
        for (OrderItem item : order.getItems()) {
            Map<String, Object> itemMap = new LinkedHashMap<>();
            itemMap.put("productId", item.getProductId());
            itemMap.put("productName", item.getProductName());
            itemMap.put("brand", item.getBrand());
            itemMap.put("unitPrice", item.getUnitPrice());
            itemMap.put("quantity", item.getQuantity());
            itemMap.put("subtotal", item.getSubtotal());
            itemList.add(itemMap);
        }
        map.put("items", itemList);
        return map;
    }

    private String trimOrNull(String value) {
        if (value == null) return null;
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
