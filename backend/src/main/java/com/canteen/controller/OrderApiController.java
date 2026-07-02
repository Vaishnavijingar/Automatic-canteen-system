package com.canteen.controller;

import com.canteen.dto.OrderRequest;
import com.canteen.model.OrderEntity;
import com.canteen.service.CanteenService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class OrderApiController {

    private final CanteenService canteenService;

    public OrderApiController(CanteenService canteenService) {
        this.canteenService = canteenService;
    }

    @GetMapping("/menu")
    public ResponseEntity<?> getMenu() {
        return ResponseEntity.ok(canteenService.getAllMenuItems());
    }

    @GetMapping("/orders")
    public ResponseEntity<List<OrderEntity>> getOrders() {
        return ResponseEntity.ok(canteenService.getAllOrders());
    }

    @PostMapping("/orders")
    public ResponseEntity<?> createOrder(@RequestBody OrderRequest request) {
        try {
            OrderEntity created = canteenService.placeOrder(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (IllegalArgumentException ex) {
            Map<String, String> error = new HashMap<>();
            error.put("message", ex.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @PutMapping("/orders/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id) {
        try {
            OrderEntity updated = canteenService.toggleOrderStatus(id);
            return ResponseEntity.ok(updated);
        } catch (IllegalArgumentException ex) {
            Map<String, String> error = new HashMap<>();
            error.put("message", ex.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }
}
