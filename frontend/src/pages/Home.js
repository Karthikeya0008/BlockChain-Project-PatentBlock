import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content">
          <h1>Secure Your Innovation with Blockchain</h1>
          <p>PatentBlock is a decentralized platform for protecting your ideas which ensures transparency, security and tamper proof records.</p>
          <a href="/ideas" className="cta-button">Register Your Idea</a>
        </div>
      </section>

      <section className="features">
        <h2>What We Do</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <img src="/assets/homeimg/Merkletree.jpg" alt="Merkle Tree" />
            <h3>Immutable Records</h3>
            <p>Your idea is permanently stored on Ethereum blockchain with the help of Merkle Tree Data Structure, ensuring authenticity.</p>
          </div>
          <div className="feature-card">
            <img src="/assets/homeimg/Tamperproof.jpg" alt="Merkle Tree" />
            <h3>Decentralized Security</h3>
            <p>No single entity can alter your intellectual property data once the hash is generated and stored in the block chain.</p>
          </div>
          <div className="feature-card">
            <img src="/assets/homeimg/Transparency.png" alt="Merkle Tree" />
            <h3>Transparency</h3>
            <p>Every submission is verifiable by anyone, maintaining trust and openness.</p>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <h2>How PatentBlock Works</h2>
        <ol>
          <li>Submit your idea details through our platform.</li>
          <li>System checks for novelty and duplicates.</li>
          <li>Idea hash with help of MerkleTree is stored on Ethereum blockchain.</li>
          <li>Get instant proof of ownership.</li>
        </ol>
      </section>
    </div>
  );
}
