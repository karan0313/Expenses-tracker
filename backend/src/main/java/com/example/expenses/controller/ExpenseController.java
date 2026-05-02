package com.example.expenses.controller;

import com.example.expenses.model.Expense;
import com.example.expenses.repository.ExpenseRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin(origins = "*")
public class ExpenseController {

    private final ExpenseRepository expenseRepository;

    public ExpenseController(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    // Save expense
    @PostMapping
    public Expense addExpense(@RequestBody Expense expense) {
        return expenseRepository.save(expense);
    }

    // Get expenses by email
    @GetMapping("/{email}")
    public List<Expense> getExpensesByEmail(@PathVariable String email) {
        return expenseRepository.findByEmail(email);
    }
}
