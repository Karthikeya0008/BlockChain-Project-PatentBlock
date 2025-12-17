import React from "react";
import IdeaList from "../components/IdeaList";

export default function IdeasRegistered({ ideas }) {
  return (
    <div>
      <h2>Ideas Registered</h2>
      <IdeaList ideas={ideas} />
    </div>
  );
}
