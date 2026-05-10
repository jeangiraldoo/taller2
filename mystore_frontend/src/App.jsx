import { useState, useEffect } from "react";
import { Form, Button } from "react-bootstrap";
import "./App.css";
import superstoreimg from "./superstore.png";

export const App = () => {
  
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  
  const [categories, setCategories] = useState([]);

  
  const fetchCategories = () => {
    fetch("http://localhost:4000/categories/")
      .then((response) => response.json())
      .then((data) => setCategories(data))
      .catch((error) => console.error("Error fetching categories:", error));
  };

  
  useEffect(() => {
    fetchCategories();
  }, []);

  
  const handleSubmit = (event) => {
    event.preventDefault();
    fetch("http://localhost:4000/categories/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("Category created:", data);
        
        fetchCategories();
        
        setName("");
        setDescription("");
      })
      .catch((error) => console.error("Error creating category:", error));
  };

  
  const colors = [
    { bg: "#EEF2FF", accent: "#6366F1", text: "#4338CA" },
    { bg: "#F0FDF4", accent: "#22C55E", text: "#15803D" },
    { bg: "#FFF7ED", accent: "#F97316", text: "#C2410C" },
    { bg: "#FDF2F8", accent: "#EC4899", text: "#BE185D" },
  ];

  return (
    <div className="App">
      <img src={superstoreimg} alt="Super Store" className="imagen" />

      {/* --- FORM SECTION --- */}
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="formName">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group controlId="formDescription">
          <Form.Label>Description</Form.Label>
          <Form.Control
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Send
        </Button>
      </Form>

      {/* --- CATEGORIES DISPLAY SECTION --- */}
      <div style={{ marginTop: "2.5rem", padding: "0 1rem" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "1.2rem",
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: "1.2rem",
              fontWeight: 600,
              color: "#1e293b",
            }}
          >
            Registered Categories
          </h3>
          <span
            style={{
              background: "#6366F1",
              color: "#fff",
              borderRadius: "999px",
              padding: "2px 12px",
              fontSize: "0.8rem",
              fontWeight: 500,
            }}
          >
            {categories.length} Total
          </span>
        </div>

        {/* Conditional rendering based on data availability */}
        {categories.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "2.5rem",
              background: "#f8fafc",
              borderRadius: "12px",
              border: "1.5px dashed #cbd5e1",
              color: "#94a3b8",
            }}
          >
            No categories registered yet.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1rem",
            }}
          >
            {/* Iterating over the categories array to render cards */}
            {categories.map((cat, index) => {
              const color = colors[index % colors.length];
              return (
                <div
                  key={cat.id}
                  style={{
                    background: "#fff",
                    borderRadius: "14px",
                    border: "1px solid #e2e8f0",
                    padding: "1.2rem",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.6rem",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "10px",
                      background: color.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: color.accent,
                    }}
                  >
                    {cat.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontWeight: 600,
                        fontSize: "1rem",
                        color: "#1e293b",
                      }}
                    >
                      {cat.name}
                    </p>
                    <p
                      style={{
                        margin: "4px 0 0",
                        fontSize: "0.85rem",
                        color: "#64748b",
                        lineHeight: 1.4,
                      }}
                    >
                      {cat.description}
                    </p>
                  </div>

                  <div
                    style={{
                      marginTop: "auto",
                      paddingTop: "0.5rem",
                      borderTop: "1px solid #f1f5f9",
                    }}
                  >
                    <span
                      style={{
                        background: color.bg,
                        color: color.text,
                        borderRadius: "6px",
                        padding: "2px 8px",
                        fontSize: "0.75rem",
                        fontWeight: 500,
                      }}
                    >
                      ID #{cat.id}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
