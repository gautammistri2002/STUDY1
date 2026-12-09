package com.electromart.repository;

import com.electromart.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Spring Data JPA Repository for the 'orders' table.
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Integer> {

    List<Order> findByUserIdOrEmailIgnoreCaseOrderByCreatedAtDesc(Integer userId, String email);

    List<Order> findByEmailIgnoreCaseOrderByCreatedAtDesc(String email);

    List<Order> findByUserIdOrderByCreatedAtDesc(Integer userId);

    List<Order> findAllByOrderByCreatedAtDesc();
}
