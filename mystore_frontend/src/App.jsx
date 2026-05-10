import { useState, useEffect } from "react";
import { Form, Button } from "react-bootstrap";
import "./App.css";
import superstoreimg from "./superstore.png";

export const App = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [categories, setCategories] = useState([]);

  // Fetch categories from the backend
  const fetchCategories = () => {
    fetch("http://localhost:4000/categories/")
      .then((response) => response.json())
      .then((data) => setCategories(data))
      .catch((error) => console.error("Error fetching categories:", error));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Handle form submission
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
        fetchCategories(); // Refresh list dynamically
        setName("");
        setDescription("");
      })
      .catch((error) => console.error("Error creating category:", error));
  };

  // Modern gradient color palette matching the reference image (Blue, Green, Orange)
  const colors = [
    {
      grad: "linear-gradient(135deg, #93c5fd, #3b82f6)",
      glow: "rgba(59, 130, 246, 0.4)",
      text: "#1e3a8a",
      idBg: "#e0e7ff",
    }, // Blue
    {
      grad: "linear-gradient(135deg, #86efac, #22c55e)",
      glow: "rgba(34, 197, 94, 0.4)",
      text: "#14532d",
      idBg: "#dcfce7",
    }, // Green
    {
      grad: "linear-gradient(135deg, #fdba74, #f97316)",
      glow: "rgba(249, 115, 22, 0.4)",
      text: "#7c2d12",
      idBg: "#ffedd5",
    }, // Orange
    {
      grad: "linear-gradient(135deg, #f472b6, #ec4899)",
      glow: "rgba(236, 72, 153, 0.4)",
      text: "#831843",
      idBg: "#fce7f3",
    }, // Pink
  ];

  return (
    <div
      className="App"
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      {/* Wrapper to keep everything centered and uniform in width */}
      <div style={{ width: "100%", maxWidth: "450px" }}>
        <img
          src={superstoreimg}
          alt="Super Store"
          className="imagen"
          style={{ display: "block", margin: "0 auto 1.5rem" }}
        />

        {/* --- FORM SECTION --- */}
        <Form onSubmit={handleSubmit} style={{ marginBottom: "2.5rem" }}>
          <Form.Group controlId="formName">
            <Form.Label style={{ color: "#e2e8f0", fontWeight: 500 }}>
              Name
            </Form.Label>
            <Form.Control
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                backgroundColor: "#27272a",
                color: "#fff",
                border: "1px solid #3f3f46",
                borderRadius: "8px",
              }}
            />
          </Form.Group>

          <Form.Group controlId="formDescription">
            <Form.Label style={{ color: "#e2e8f0", fontWeight: 500 }}>
              Description
            </Form.Label>
            <Form.Control
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              style={{
                backgroundColor: "#27272a",
                color: "#fff",
                border: "1px solid #3f3f46",
                borderRadius: "8px",
              }}
            />
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            style={{
              backgroundColor: "#af4c51",
              border: "none",
              borderRadius: "8px",
              fontWeight: 600,
            }}
          >
            Send
          </Button>
        </Form>

        {/* --- CATEGORIES DISPLAY SECTION (Modern Single Container) --- */}
        <div
          style={{
            background: "#1e1e20", // Deep dark background
            borderRadius: "16px",
            border: "1px solid #2e2e32",
            padding: "1.5rem",
            boxShadow:
              "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.3)",
          }}
        >
          {/* Header */}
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
                fontWeight: 500,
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
                padding: "4px 12px",
                fontSize: "0.8rem",
                fontWeight: 600,
              }}
            >
              {categories.length} Total
            </span>
          </div>

          {/* List Content */}
          {categories.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "2rem 0",
                color: "#71717a",
                fontSize: "0.95rem",
              }}
            >
              No categories registered yet.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column" }}>
              {categories.map((cat, index) => {
                const color = colors[index % colors.length];

                return (
                  <div key={cat.id}>
                    {/* List Item Row */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "0.8rem",
                        transition: "all 0.25s ease", // Smooth transition for hover
                        cursor: "default",
                        borderRadius: "12px",
                      }}
                      // Hover Lift Effect applied directly
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform =
                          "translateY(-3px) scale(1.01)";
                        e.currentTarget.style.backgroundColor =
                          "rgba(255, 255, 255, 0.05)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "none";
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      {/* Avatar with Gradient and Glow */}
                      <div
                        style={{
                          background: color.grad,
                          boxShadow: `0 0 15px ${color.glow}, inset 0 2px 4px rgba(255,255,255,0.3)`,
                          width: "48px",
                          height: "48px",
                          borderRadius: "12px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "1.4rem",
                          fontWeight: 700,
                          color: "#fff",
                          textShadow: "0 2px 4px rgba(0,0,0,0.3)",
                        }}
                      >
                        {cat.name.charAt(0).toUpperCase()}
                      </div>

                      {/* Text Information */}
                      <div
                        style={{
                          flex: 1,
                          marginLeft: "1.2rem",
                          textAlign: "left",
                        }}
                      >
                        <p
                          style={{
                            margin: 0,
                            fontWeight: 600,
                            fontSize: "1.05rem",
                            color: "#f8fafc",
                          }}
                        >
                          {cat.name}
                        </p>
                        <p
                          style={{
                            margin: "2px 0 0",
                            fontSize: "0.85rem",
                            color: "#a1a1aa",
                          }}
                        >
                          {cat.description}
                        </p>
                      </div>

                      {/* ID Badge matching the second image */}
                      <div style={{ marginLeft: "1rem" }}>
                        <span
                          style={{
                            background: color.idBg,
                            color: color.text,
                            borderRadius: "20px",
                            padding: "4px 10px",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                          }}
                        >
                          ID #{cat.id}
                        </span>
                      </div>
                    </div>

                    {/* Dashed Separator with accent (only render if it's NOT the last item) */}
                    {index < categories.length - 1 && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          margin: "0.4rem 0",
                          opacity: 0.3,
                        }}
                      >
                        <div
                          style={{ flex: 1, borderTop: "1px dashed #a1a1aa" }}
                        ></div>
                        <span
                          style={{
                            color: "#ef4444",
                            fontSize: "10px",
                            margin: "0 8px",
                          }}
                        >
                          ✦
                        </span>
                        <div
                          style={{ flex: 1, borderTop: "1px dashed #a1a1aa" }}
                        ></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
