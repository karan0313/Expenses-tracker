import React, { useState } from 'react';

const ExpenseList = ({ expenses, onDelete, onUpdate }) => {

    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        description: '',
        amount: '',
        category: '',
        date: ''
    });

    const startEdit = (expense) => {
        setEditingId(expense.id);
        setFormData(expense);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

   const saveUpdate = () => {
    onUpdate({
        ...formData,
        amount: parseFloat(formData.amount)
    });
    setEditingId(null);
};

    if (expenses.length === 0) {
        return (
            <div className="card" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                <p>No expenses found. Add one to get started!</p>
            </div>
        );
    }

    return (
        <div className="expense-list">
            {expenses.map((expense) => (
                <div key={expense.id} className="expense-item">

                    {editingId === expense.id ? (
                        // EDIT MODE
                        <>
                            <div className="expense-details">
                                <input
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                />

                                <input
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                />

                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <input
                                    name="amount"
                                    type="number"
                                    value={formData.amount}
                                    onChange={handleChange}
                                />

                                <button onClick={saveUpdate}>Save</button>
                            </div>
                        </>
                    ) : (
                        // NORMAL VIEW
                        <>
                            <div className="expense-details">
                                <h3>{expense.description}</h3>
                                <div className="expense-meta">
                                    {expense.category} • {expense.date}
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <span className="expense-amount">
                                    ₹{expense.amount.toFixed(2)}
                                </span>

                                <button onClick={() => startEdit(expense)}>
                                    Edit
                                </button>

                                <button
                                    className="danger"
                                    onClick={() => onDelete(expense.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </>
                    )}

                </div>
            ))}
        </div>
    );
};

export default ExpenseList;
