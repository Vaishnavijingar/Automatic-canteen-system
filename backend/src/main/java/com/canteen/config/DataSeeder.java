package com.canteen.config;

import com.canteen.model.MenuItem;
import com.canteen.repository.MenuItemRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedMenu(MenuItemRepository menuItemRepository) {
        return args -> {
            if (menuItemRepository.count() == 0) {
                menuItemRepository.save(new MenuItem("Veg Burger", "Crispy patty with lettuce and special sauce.", 80, "🍔"));
                menuItemRepository.save(new MenuItem("Paneer Wrap", "Stuffed wrap with grilled paneer and veggies.", 95, "🌯"));
                menuItemRepository.save(new MenuItem("Masala Fries", "Hot and crunchy fries with spice mix.", 70, "🍟"));
                menuItemRepository.save(new MenuItem("Cold Coffee", "Chilled coffee with rich flavor.", 60, "☕"));
                menuItemRepository.save(new MenuItem("Pizza Slice", "Cheesy slice with tomato and herbs.", 110, "🍕"));
                menuItemRepository.save(new MenuItem("Fruit Juice", "Fresh seasonal juice.", 55, "🧃"));
            }
        };
    }
}
