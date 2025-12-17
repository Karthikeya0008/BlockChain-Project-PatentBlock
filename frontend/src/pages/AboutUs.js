// src/pages/AboutUs.js
import React from "react";
import "../styles/AboutUs.css"; // ✅ correct path
import member1 from "D:/PatentBlock/PatentBlock/frontend/src/assets/team/member1.jpg";
import member2 from "../assets/team/member2.jpg";
import member3 from "../assets/team/member3.jpg";
import member4 from "../assets/team/member4.jpg";

export default function AboutUs() {
  const team = [
    { img: member1, name: "Dara Karthikeya", role: "23MIC0008" },
    { img: member2, name: "Ajay Tanuku", role: "23MID0183" },
    { img: member3, name: "Kumara Gurubaran", role: "23MID0146" },
    { img: member4, name: "Nirmal", role: "23MID0282" },
  ];

  return (
    <div className="about-container">
      <h2>About PatentBlock</h2>
      <p className="about-desc">
        PatentBlock is a blockchain-based decentralized Intellectual Property registry.
        It ensures secure, transparent, and tamper-proof idea submissions.
      </p>
      <p>
        After more than 10 discussions, We four have decided on the topic and built this because everyday 1000's of ideas are born
        and more than 1000 ideas are lost due to copy right and patent issues. so we have designed this using block chain concepts
        such that the legal owner of the idea gets to know how similar the idea is to the currently existing ideas and add his/her idea 
        to the blockchain network we have built using hardhat.
      </p>

      
      <div className="team-section">
        {team.map((m, idx) => (
          <div key={idx} className="team-member">
            <div className="avatar-wrap">
              <img src={m.img} alt={m.name} className="team-avatar" />
            </div>
            <p className="team-name">{m.name}</p>
            <p className="team-role">{m.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
