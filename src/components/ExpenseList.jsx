import React, { useState, useEffect } from "react";
import { Table, Button, Container, Alert, Badge, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import API from "../api";

export default function ExpenseList() {
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const res = await API.get("/expenses");
      setExpenses(res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch expenses");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) {
      return;
    }

    try {
      await API.delete(`/expenses/${id}`);
      setExpenses(expenses.filter((exp) => exp._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete expense");
    }
  };

  const getCategoryEmoji = (category) => {
    const emojis = {
      Food: "🍔",
      Travel: "✈️",
      Shopping: "🛍️",
      Bills: "📄",
      Other: "📌",
    };
    return emojis[category] || "📌";
  };

  const getCategoryColor = (category) => {
    const colors = {
      Food: "danger",
      Travel: "info",
      Shopping: "warning",
      Bills: "secondary",
      Other: "primary",
    };
    return colors[category] || "primary";
  };

  const calculateTotal = () => {
    return expenses.reduce((total, exp) => total + exp.amount, 0).toFixed(2);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <Container className="mt-5">
        <Alert variant="info">Loading expenses...</Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-5">
      <Row className="mb-4">
        <Col>
          <h2>📊 Your Expenses</h2>
        </Col>
        <Col className="text-end">
          <Link to="/add">
            <Button variant="success">➕ Add Expense</Button>
          </Link>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      {expenses.length === 0 ? (
        <Alert variant="info">
          No expenses yet. <Link to="/add">Click here to add one!</Link>
        </Alert>
      ) : (
        <>
          <div className="mb-3 p-3 bg-light rounded">
            <h5>
              Total Spent: <span className="text-danger">₹{calculateTotal()}</span>
            </h5>
          </div>

          <div className="table-responsive">
            <Table striped bordered hover>
              <thead className="table-dark">
                <tr>
                  <th>Title</th>
                  <th>Amount</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((expense) => (
                  <tr key={expense._id}>
                    <td>{expense.title}</td>
                    <td className="fw-bold">₹{expense.amount.toFixed(2)}</td>
                    <td>
                      <Badge bg={getCategoryColor(expense.category)}>
                        {getCategoryEmoji(expense.category)} {expense.category}
                      </Badge>
                    </td>
                    <td>{formatDate(expense.date)}</td>
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(expense._id)}
                      >
                        🗑️ Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </>
      )}
    </Container>
  );
}
