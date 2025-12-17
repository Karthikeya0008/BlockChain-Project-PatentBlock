const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const crypto = require("crypto");
const { ethers } = require("ethers");
const fs = require("fs");
require("dotenv").config();
const { MerkleTree } = require("merkletreejs");
const keccak256 = require("keccak256");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// === Blockchain setup ===
const PROVIDER_URL = "http://127.0.0.1:8545";
const provider = new ethers.JsonRpcProvider(PROVIDER_URL);

const contractJSON = JSON.parse(
  fs.readFileSync("./artifacts/contracts/IdeaRegistry.sol/IdeaRegistry.json")
);
const contractABI = contractJSON.abi;

const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

let contract;
(async () => {
  const signer = await provider.getSigner(0);
  contract = new ethers.Contract(CONTRACT_ADDRESS, contractABI, signer);
  console.log("✅ Connected to smart contract at:", CONTRACT_ADDRESS);
})();

// In-memory idea store
let ideas = [];

// Hash helper (SHA-256)
const generateHash = (ideaData) => {
  const dataString = `${ideaData.ideaName}|${ideaData.novelty}|${ideaData.description}`;
  return crypto.createHash("sha256").update(dataString).digest("hex");
};

// Similarity check
const checkSimilarity = (newIdea) => {
  let similarTo = null;
  let similarityScore = 0;
  for (const idea of ideas) {
    const wordsNew = newIdea.description.split(" ");
    const wordsExisting = idea.description.split(" ");
    const common = wordsNew.filter((w) => wordsExisting.includes(w));
    const percent = (common.length / wordsNew.length) * 100;
    if (percent > similarityScore) {
      similarityScore = percent;
      similarTo = idea.ideaName;
    }
  }
  return { similarityScore, similarTo };
};

// Build Merkle tree & return root
const getMerkleRoot = () => {
  if (ideas.length === 0) return null;
  const leaves = ideas.map((i) => keccak256(i.hash));
  const tree = new MerkleTree(leaves, keccak256, { sortPairs: true });
  return tree.getHexRoot();
};

// POST /submit → store idea + update Merkle root
app.post("/submit", async (req, res) => {
  const ideaData = req.body;

  if (!ideaData.ideaName || !ideaData.novelty || !ideaData.description)
    return res.status(400).json({ message: "All fields are required" });

  const { similarityScore, similarTo } = checkSimilarity(ideaData);
  const hash = generateHash(ideaData);

  const newIdea = {
    ...ideaData,
    hash,
    similarityScore,
    similarTo,
    timestamp: new Date().toLocaleString(),
  };
  ideas.push(newIdea);

  // Push to Block Chain
  try {
    const tx = await contract.submitIdea(ideaData.ideaName, ideaData.novelty, hash);
    await tx.wait();
    console.log("Idea stored on blockchain:", tx.hash);
  } catch (err) {
    console.error("Blockchain error:", err.message);
  }

  // 🌳 Update Merkle root
  const merkleRoot = getMerkleRoot();
  console.log("Merkle Root Updated:", merkleRoot);

  res.json({
    message: "Idea submitted & Merkle tree updated!",
    data: { ...newIdea, merkleRoot },
  });
});

// GET /ideas → all ideas + current Merkle root
app.get("/ideas", (req, res) => {
  const merkleRoot = getMerkleRoot();
  res.json({ ideas, merkleRoot });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
