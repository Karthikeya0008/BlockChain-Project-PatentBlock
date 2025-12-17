import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [account, setAccount] = useState(null);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setAccount(accounts[0]);
      } catch (error) {
        console.error("User rejected wallet connection:", error);
      }
    } else {
      alert("MetaMask not found! Please install the MetaMask extension.");
    }
  };

  return (
    <nav className="navbar">
      <div className="logo">PatentBlock - Blockchain Project</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/ideas">Ideas</Link></li>
        <li><Link to="/submit">Submit Idea</Link></li>
        <li><Link to="/about">About Us</Link></li>
      </ul>

      <button className="wallet-btn" onClick={connectWallet}>
        {account
          ? `${account.slice(0, 6)}...${account.slice(-4)}`
          : "Connect Wallet"}
      </button>
    </nav>
  );
}
