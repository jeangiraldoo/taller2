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
    { bg: "rgba(99, 102, 241, 0.15)", accent: "#818cf8", text: "#a5b4fc" }, // Indigo
    { bg: "rgba(34, 197, 94, 0.15)", accent: "#4ade80", text: "#86efac" }, // Green
    { bg: "rgba(249, 115, 22, 0.15)", accent: "#fb923c", text: "#fdba74" }, // Orange
    { bg: "rgba(236, 72, 153, 0.15)", accent: "#f472b6", text: "#f9a8d4" }, // Pink
    { bg: "rgba(14, 165, 233, 0.15)", accent: "#38bdf8", text: "#7dd3fc" }, // Sky
  ];

  return (
    <div className="App">
      <img src={superstoreimg} alt="Super Store" className="imagen" />

      {/* --- FORM SECTION --- */}
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="formName">
          <Form.Label style={{ color: "#f8fafc" }}>Name</Form.Label>
          <Form.Control
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              backgroundColor: "#333",
              color: "#fff",
              borderColor: "#555",
            }}
          />
        </Form.Group>

        <Form.Group controlId="formDescription">
          <Form.Label style={{ color: "#f8fafc" }}>Description</Form.Label>
          <Form.Control
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{
              backgroundColor: "#333",
              color: "#fff",
              borderColor: "#555",
            }}
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Send
        </Button>
      </Form>

      {/* --- CATEGORIES DISPLAY SECTION --- */}
      <div style={{ marginTop: "3rem", padding: "0 1rem", textAlign: "left" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "1.5rem",
            borderBottom: "1px solid #3f3f46",
            paddingBottom: "0.8rem",
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: "1.3rem",
              fontWeight: 600,
              color: "#f8fafc",
            }}
          >
            Registered Categories
          </h3>
          <span
            style={{
              background: "#af4c51",
              color: "#fff",
              borderRadius: "999px",
              padding: "3px 12px",
              fontSize: "0.85rem",
              fontWeight: 600,
              letterSpacing: "0.5px",
            }}
          >
            {categories.length} Total
          </span>
        </div>

        {categories.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "2.5rem",
              background: "#2a2a2a",
              borderRadius: "12px",
              border: "1.5px dashed #4b5563",
              color: "#94a3b8",
            }}
          >
            No categories registered yet.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "1.2rem",
            }}
          >
            {categories.map((cat, index) => {
              const color = colors[index % colors.length];
              return (
                <div
                  key={cat.id}
                  style={{
                    background: "#2c2c2c",
                    borderRadius: "14px",
                    border: "1px solid #3f3f46",
                    padding: "1.2rem",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.8rem",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 12px rgba(0,0,0,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow =
                      "0 4px 6px rgba(0,0,0,0.3)";
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                    }}
                  >
                    <div
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "10px",
                        background: color.bg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.2rem",
                        fontWeight: 700,
                        color: color.accent,
                        border: `1px solid ${color.accent}40`,
                      }}
                    >
                      {cat.name.charAt(0).toUpperCase()}
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontWeight: 600,
                        fontSize: "1.05rem",
                        color: "#f8fafc",
                        wordBreak: "break-word",
                      }}
                    >
                      {cat.name}
                    </p>
                  </div>

                  <p
                    style={{
                      margin: "0",
                      fontSize: "0.9rem",
                      color: "#a1a1aa",
                      lineHeight: 1.5,
                      flexGrow: 1,
                    }}
                  >
                    {cat.description}
                  </p>

                  <div
                    style={{
                      marginTop: "0.5rem",
                      paddingTop: "0.8rem",
                      borderTop: "1px solid #3f3f46",
                    }}
                  >
                    <span
                      style={{
                        background: color.bg,
                        color: color.text,
                        borderRadius: "6px",
                        padding: "3px 8px",
                        fontSize: "0.75rem",
                        fontWeight: 600,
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
