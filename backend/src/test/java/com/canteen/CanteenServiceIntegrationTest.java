package com.canteen;

import com.canteen.dto.OrderItemRequest;
import com.canteen.dto.OrderRequest;
import com.canteen.model.MenuItem;
import com.canteen.service.CanteenService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

@SpringBootTest
class CanteenServiceIntegrationTest {

    @Autowired
    private CanteenService canteenService;

    @Test
    void shouldCreateOrderWithItemsAndTotal() {
        MenuItem menuItem = canteenService.getAllMenuItems().stream().findFirst().orElseThrow();

        OrderItemRequest itemRequest = new OrderItemRequest();
        itemRequest.setMenuItemId(menuItem.getId());
        itemRequest.setQuantity(2);

        OrderRequest request = new OrderRequest();
        request.setCustomerName("Asha");
        request.setTableNo("A12");
        request.setPaymentType("Cash");
        request.setItems(List.of(itemRequest));

        var createdOrder = canteenService.placeOrder(request);

        assertEquals("Asha", createdOrder.getCustomerName());
        assertFalse(createdOrder.getItems().isEmpty());
        assertEquals(2, createdOrder.getItems().get(0).getQuantity());
        assertEquals(menuItem.getPrice() * 2 + Math.round(menuItem.getPrice() * 2 * 0.05f), createdOrder.getTotal());
    }
}
