package com.electromart.dto;

import java.math.BigDecimal;

/**
 * Line-item DTO inside PlaceOrderRequest.
 */
public class OrderItemRequest {
    private Integer productId;
    private String productName;
    private String brand;
    private BigDecimal unitPrice;
    private Integer quantity;

    public OrderItemRequest() {}

    public Integer getProductId() { return productId; }
    public void setProductId(Integer productId) { this.productId = productId; }

    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }

    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }

    public BigDecimal getUnitPrice() { return unitPrice; }
    public void setUnitPrice(BigDecimal unitPrice) { this.unitPrice = unitPrice; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
}
