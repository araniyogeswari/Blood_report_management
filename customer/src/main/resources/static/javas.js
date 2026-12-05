
const API_URL = "/api/customers";

let editing = false;

document.addEventListener("DOMContentLoaded", getCustomers);

document.getElementById("customerForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const customer = {
        customerId: Number(document.getElementById("customerId").value),
        customerName: document.getElementById("customerName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        city: document.getElementById("city").value,
        address: document.getElementById("address").value,
        customerType: document.getElementById("customerType").value
    };

    try {
        const url = editing
            ? `${API_URL}/${customer.customerId}`
            : API_URL;

        const method = editing ? "PUT" : "POST";

        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(customer)
        });

        if (!response.ok) {
            throw new Error("Unable to save customer. Check the ID and email.");
        }

        alert(editing ? "Customer updated successfully!" : "Customer added successfully!");

        resetForm();
        getCustomers();

    } catch (error) {
        alert(error.message);
    }
});

async function getCustomers() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch customers");
        }

        const customers = await response.json();
        displayCustomers(customers);

    } catch (error) {
        alert(error.message);
    }
}

function displayCustomers(customers) {
    const table = document.getElementById("customerTable");
    table.innerHTML = "";

    customers.forEach(customer => {
        const row = document.createElement("tr");

        const values = [
            customer.customerId,
            customer.customerName,
            customer.email,
            customer.phone,
            customer.city,
            customer.address,
            customer.customerType
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editCustomer(customer);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteCustomer(customer.customerId);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        table.appendChild(row);
    });
}

function editCustomer(customer) {
    document.getElementById("customerId").value = customer.customerId;
    document.getElementById("customerName").value = customer.customerName;
    document.getElementById("email").value = customer.email;
    document.getElementById("phone").value = customer.phone;
    document.getElementById("city").value = customer.city;
    document.getElementById("address").value = customer.address;
    document.getElementById("customerType").value = customer.customerType;

    document.getElementById("customerId").readOnly = true;

    editing = true;

    document.getElementById("formTitle").textContent = "Update Customer";
    document.getElementById("submitBtn").textContent = "Update Customer";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deleteCustomer(id) {
    if (!confirm("Are you sure you want to delete this customer?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete customer");
        }

        alert("Customer deleted successfully!");
        getCustomers();

    } catch (error) {
        alert(error.message);
    }
}

async function searchCustomer() {
    const id = document.getElementById("searchId").value;

    if (!id) {
        alert("Please enter a Customer ID");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Customer not found");
        }

        const customer = await response.json();
        displayCustomers([customer]);

    } catch (error) {
        alert(error.message);
    }
}

function resetForm() {
    document.getElementById("customerForm").reset();

    document.getElementById("customerId").readOnly = false;

    editing = false;

    document.getElementById("formTitle").textContent = "Add Customer";
    document.getElementById("submitBtn").textContent = "Add Customer";
}
