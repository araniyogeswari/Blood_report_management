
package com.example.customer.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.customer.DAO.CustomerDAO;
import com.example.customer.Model.Customer;

@Service
public class CustomerService {

    private final CustomerDAO customerDAO;

    public CustomerService(CustomerDAO customerDAO) {
        this.customerDAO = customerDAO;
    }

    public Customer addCustomer(Customer customer) {
        return customerDAO.saveCustomer(customer);
    }

    public List<Customer> getAllCustomers() {
        return customerDAO.getAllCustomers();
    }

    public Optional<Customer> getCustomerById(Long id) {
        return customerDAO.getCustomerById(id);
    }

    public Customer updateCustomer(Long id, Customer customer) {
        Optional<Customer> existingCustomer = customerDAO.getCustomerById(id);

        if (existingCustomer.isPresent()) {
            customer.setCustomerId(id);
            return customerDAO.saveCustomer(customer);
        }

        throw new RuntimeException("Customer not found with ID: " + id);
    }

    public void deleteCustomer(Long id) {
        if (customerDAO.getCustomerById(id).isPresent()) {
            customerDAO.deleteCustomer(id);
        } else {
            throw new RuntimeException("Customer not found with ID: " + id);
        }
    }
}
