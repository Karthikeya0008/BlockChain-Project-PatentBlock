import React from "react";
import "./IdeaList.css";

export default function IdeaList({ ideas }) {
  if (ideas.length === 0) {
    return <p className="no-ideas">No ideas submitted yet.</p>;
  }

  return (
    <div className="idea-list">
      <h2>Registered Ideas</h2>
      {ideas.map((idea, index) => (
        <div key={index} className="idea-card">
          <h3>{idea.ideaName}</h3>
          <p><strong>Novelty:</strong> {idea.novelty}</p>
          <p>{idea.description}</p>
          <span className="timestamp">{idea.timestamp}</span>
        </div>
      ))}
    </div>
  );
}
