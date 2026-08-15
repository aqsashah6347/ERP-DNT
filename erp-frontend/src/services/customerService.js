import axios from 'axios';

// 1. Define your backend's URL base configuration
const API_BASE_URL = 'http://localhost:5000/api'; // Replace with your real .NET/Node port

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

export const customerService = {
  // 2. Fetch all customers from database
  getAll: async () => {
    try {
      const response = await api.get('/customers');
      return response.data; // Returns the array of customers from your database
    } catch (error) {
      console.error("Error pulling database records:", error);
      throw error;
    }
  },
  
  // 3. Post/Write a new customer to the database
  addCustomer: async (customerData) => {
    try {
      const response = await api.post('/customers', customerData);
      return response.data; // Returns the newly created database record with its new ID
    } catch (error) {
      console.error("Error creating database record:", error);
      throw error;
    }
  }
};