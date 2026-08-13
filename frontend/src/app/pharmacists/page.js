
"use client";
 
import React, { useState } from "react";
 
export default function PharmacistsPage() {
  const [location, setLocation] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setAnswer("");
    setLoading(true);
 
    try {
      const res = await fetch("http://127.0.0.1:8000/gemini-pharmacist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location: location || "India" }),
      });
 
      const data = await res.json();
 
      if (!res.ok) {
        setError(data.error || "Unable to connect to Gemini.");
      } else {
        setAnswer(data.answer);
      }
    } catch (err) {
      setError("Unable to connect to Gemini.");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", padding: "0 20px" }}>
      <h1 style={{ color: "#2e7d32" }}>Agricultural Pharmacy Assistant</h1>
      <p>Get AI-powered agricultural treatment guidance.</p>
 
      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter your location (e.g. Hyderabad, Telangana)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            marginBottom: "12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            backgroundColor: "#2e7d32",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          {loading ? "Loading..." : "Get Agricultural Advice"}
        </button>
      </form>
 
      {error && (
        <p style={{ color: "red", marginTop: "20px" }}>{error}</p>
      )}
 
      {answer && (
        <div style={{ marginTop: "20px", whiteSpace: "pre-wrap" }}>
          {answer}
        </div>
      )}
    </div>
  );
}
 