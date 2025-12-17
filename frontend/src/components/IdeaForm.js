import React, { useState } from "react";
import "./IdeaForm.css";

export default function IdeaForm({ onSubmit }) {
  const [ideaName, setIdeaName] = useState("");
  const [novelty, setNovelty] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!ideaName || !novelty || !description) {
      alert("Please fill out all fields.");
      return;
    }

    const ideaData = { ideaName, novelty, description };

    try {
      const response = await fetch("http://localhost:5000/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ideaData),
      });

      const result = await response.json();

      if (response.ok) {
        alert(
          `Idea registered!\nSimilarity: ${result.data.similarityScore.toFixed(
            1
          )}% ${
            result.data.similarTo
              ? `(Similar to: ${result.data.similarTo})`
              : ""
          }`
        );
        onSubmit(result.data);
      } else {
        alert("Error: " + result.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to connect to backend.");
    }

    setIdeaName("");
    setNovelty("");
    setDescription("");
  };

  return (
    <form className="idea-form" onSubmit={handleSubmit}>
      <h2>Submit Your Idea</h2>

      <label>Idea Name</label>
      <input
        type="text"
        value={ideaName}
        onChange={(e) => setIdeaName(e.target.value)}
        placeholder="Enter your idea name"
      />

      <label>Novelty (What makes it unique?)</label>
      <input
        type="text"
        value={novelty}
        onChange={(e) => setNovelty(e.target.value)}
        placeholder="Describe the novelty"
      />

      <label>Description</label>
      <textarea
        rows="5"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Briefly explain your idea"
      ></textarea>

      <button type="submit">Check & Register</button>
    </form>
  );
}
