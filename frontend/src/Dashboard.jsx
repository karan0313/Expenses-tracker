import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddExpenseForm from './components/AddExpenseForm';
import ExpenseList from './components/ExpenseList';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

// Backend API
const API_BASE = 'http://localhost:8080/api/expenses';

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchExpenses();
  }, []);

  // Fetch expenses by logged in email
  const fetchExpenses = async () => {
    try {
      const userEmail = localStorage.getItem("userEmail");

      const response = await axios.get(`${API_BASE}/${userEmail}`);
      setExpenses(response.data);
      setLoading(false);

    } catch (err) {
      console.error("Error fetching expenses:", err);
      setError("Failed to connect to backend. Ensure Spring Boot is running.");
      setLoading(false);
    }
  };

  // Add expense
  const handleAddExpense = async (newExpense) => {
    try {
      const userEmail = localStorage.getItem("userEmail");

      const response = await axios.post(API_BASE, {
        ...newExpense,
        email: userEmail
      });

      setExpenses([...expenses, response.data]);

    } catch (err) {
      console.error("Error adding expense:", err);
      alert("Failed to add expense");
    }
  };

  // Total calculation
  const totalExpenses = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  // Pie chart data
  const categoryTotals = {};
  expenses.forEach(exp => {
    categoryTotals[exp.category] =
      (categoryTotals[exp.category] || 0) + exp.amount;
  });

  const pieData = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        data: Object.values(categoryTotals),
        backgroundColor: ['#ff6384', '#36a2eb', '#ffce56', '#4caf50']
      }
    ]
  };

  return (
    <div>
      <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1>💰 Expenses Tracker</h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Manage your finances efficiently
        </p>
      </header>

      {error && (
        <div
          style={{
            backgroundColor: 'rgba(207, 102, 121, 0.2)',
            color: '#cf6679',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '2rem',
            textAlign: 'center'
          }}
        >
          {error}
        </div>
      )}

      <div className="dashboard">
        <aside>

          {/* Total */}
          <div className="card" style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <h3>Total Spent</h3>
            <div
              style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                color: 'var(--primary)'
              }}
            >
              ₹{totalExpenses.toFixed(2)}
            </div>
          </div>

          {/* Pie Chart */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <h3>Expense Overview</h3>

            {expenses.length > 0 ? (
              <div style={{ height: "260px" }}>
                <Pie
                  data={pieData}
                  options={{
                    maintainAspectRatio: false,
                    plugins: {
                      legend: { position: 'bottom' }
                    }
                  }}
                />
              </div>
            ) : (
              <p>No data</p>
            )}
          </div>

          <AddExpenseForm onAdd={handleAddExpense} />

        </aside>

        <main>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem'
            }}
          >
            <h2>Recent Expenses</h2>
            <span>{expenses.length} items</span>
          </div>

          {loading ? (
            <p>Loading expenses...</p>
          ) : (
            <ExpenseList expenses={expenses} />
          )}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
