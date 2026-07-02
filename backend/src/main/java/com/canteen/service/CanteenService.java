package com.canteen.service;

import com.canteen.dto.OrderItemRequest;
import com.canteen.dto.OrderRequest;
import com.canteen.model.MenuItem;
import com.canteen.model.OrderEntity;
import com.canteen.model.OrderItem;
import com.canteen.model.OrderStatus;
import com.canteen.repository.MenuItemRepository;
import com.canteen.repository.OrderRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CanteenService {

    private final MenuItemRepository menuItemRepository;
    private final OrderRepository orderRepository;

    public CanteenService(MenuItemRepository menuItemRepository, OrderRepository orderRepository) {
        this.menuItemRepository = menuItemRepository;
        this.orderRepository = orderRepository;
    }

    @Transactional
    public List<MenuItem> getAllMenuItems() {
        return menuItemRepository.findAll();
    }

    @Transactional
    public List<OrderEntity> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public OrderEntity placeOrder(OrderRequest request) {
        if (request == null || request.getItems() == null || request.getItems().isEmpty()) {
            throw new IllegalArgumentException("Please add at least one item to the order.");
        }

        if (request.getCustomerName() == null || request.getCustomerName().isBlank()) {
            throw new IllegalArgumentException("Customer name is required.");
        }

        OrderEntity order = new OrderEntity();
        order.setCustomerName(request.getCustomerName());
        order.setTableNo(request.getTableNo());
        order.setPaymentType(request.getPaymentType());
        order.setStatus(OrderStatus.PREPARING);

        int subtotal = 0;

        for (OrderItemRequest itemRequest : request.getItems()) {
            if (itemRequest.getMenuItemId() == null || itemRequest.getQuantity() == null || itemRequest.getQuantity() <= 0) {
                throw new IllegalArgumentException("Each item must have a valid menu item and quantity.");
            }

            MenuItem menuItem = menuItemRepository.findById(itemRequest.getMenuItemId())
                    .orElseThrow(() -> new IllegalArgumentException("Menu item not found: " + itemRequest.getMenuItemId()));

            OrderItem orderItem = new OrderItem();
            orderItem.setMenuItem(menuItem);
            orderItem.setQuantity(itemRequest.getQuantity());
            order.addItem(orderItem);

            subtotal += menuItem.getPrice() * itemRequest.getQuantity();
        }

        int serviceCharge = Math.round(subtotal * 0.05f);
        order.setTotal(subtotal + serviceCharge);

        return orderRepository.save(order);
    }

    @Transactional
    public OrderEntity toggleOrderStatus(Long orderId) {
        OrderEntity order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Order not found: " + orderId));
        order.setStatus(order.getStatus() == OrderStatus.SERVED ? OrderStatus.PREPARING : OrderStatus.SERVED);
        return orderRepository.save(order);
    }
}
