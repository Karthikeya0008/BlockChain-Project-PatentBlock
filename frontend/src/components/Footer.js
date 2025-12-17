import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} PatentBlock | Blockchain-Powered Idea Protection</p>
    </footer>
  );
}
