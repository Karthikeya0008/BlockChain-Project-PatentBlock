const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying IdeaRegistry contract...");

  const IdeaRegistry = await hre.ethers.getContractFactory("IdeaRegistry");
  const ideaRegistry = await IdeaRegistry.deploy();

  await ideaRegistry.waitForDeployment();

  console.log(`✅ Contract deployed at: ${ideaRegistry.target}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

