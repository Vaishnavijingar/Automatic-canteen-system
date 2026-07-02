package com.canteen.controller;

import com.canteen.service.CanteenService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    private final CanteenService canteenService;

    public HomeController(CanteenService canteenService) {
        this.canteenService = canteenService;
    }

    @GetMapping("/")
    public String homePage(Model model) {
        model.addAttribute("menuItems", canteenService.getAllMenuItems());
        model.addAttribute("orders", canteenService.getAllOrders());
        return "index";
    }
}
