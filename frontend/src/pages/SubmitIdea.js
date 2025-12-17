import React from "react";
import IdeaForm from "../components/IdeaForm";

export default function SubmitIdea({ onSubmit }) {
  return (
    <div>
      <IdeaForm onSubmit={onSubmit} />
    </div>
  );
}
