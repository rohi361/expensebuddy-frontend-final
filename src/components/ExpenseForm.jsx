import React, { useState } from "react";
import { Form, Button, Card, Alert, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function ExpenseForm() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Other");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      // Validate inputs
      if (!title || !amount || !category || !date) {
        setError("All fields are required");
        return;
      }

      if (parseFloat(amount) <= 0) {
        setError("Amount must be greater than 0");
        return;
      }

      await API.post("/expenses", {
        title,
        amount: parseFloat(amount),
        category,
        date,
      });

      setSuccess("Expense added successfully! 🎉");
      setTitle("");
      setAmount("");
      setCategory("Other");
      setDate(new Date().toISOString().split("T")[0]);

      // Redirect after 1.5 seconds
      setTimeout(() => {
        navigate("/expenses");
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add expense");
    }
  };

  return (
    <Container className="mt-5">
      <div className="d-flex justify-content-center">
        <Card style={{ width: "30rem" }}>
          <Card.Body>
            <Card.Title className="text-center mb-4">➕ Add New Expense</Card.Title>

            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formTitle">
                <Form.Label>Expense Title</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="e.g., Grocery Shopping"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formAmount">
                <Form.Label>Amount (₹)</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formCategory">
                <Form.Label>Category</Form.Label>
                <Form.Select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Food">🍔 Food</option>
                  <option value="Travel">✈️ Travel</option>
                  <option value="Shopping">🛍️ Shopping</option>
                  <option value="Bills">📄 Bills</option>
                  <option value="Other">📌 Other</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formDate">
                <Form.Label>Date</Form.Label>
                <Form.Control
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </Form.Group>

              <Button variant="success" type="submit" className="w-100">
                Add Expense
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </div>
    </Container>
  );
}
