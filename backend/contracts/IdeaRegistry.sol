// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract IdeaRegistry {
    struct Idea {
        string ideaName;
        string novelty;
        string descriptionHash;
        uint256 timestamp;
        address submittedBy;
    }

    mapping(bytes32 => Idea) public ideas; // Store idea by hash
    bytes32[] public ideaHashes; // Keep list of all idea hashes

    event IdeaSubmitted(
        address indexed user,
        string ideaName,
        string novelty,
        string descriptionHash,
        bytes32 ideaHash,
        uint256 timestamp
    );

    // Function to register idea
    function submitIdea(
        string memory _ideaName,
        string memory _novelty,
        string memory _descriptionHash
    ) public returns (bytes32) {
        // Generate hash for idea content
        bytes32 ideaHash = keccak256(
            abi.encodePacked(_ideaName, _novelty, _descriptionHash, msg.sender, block.timestamp)
        );

        require(ideas[ideaHash].timestamp == 0, "Idea already exists!");

        ideas[ideaHash] = Idea({
            ideaName: _ideaName,
            novelty: _novelty,
            descriptionHash: _descriptionHash,
            timestamp: block.timestamp,
            submittedBy: msg.sender
        });

        ideaHashes.push(ideaHash);

        emit IdeaSubmitted(msg.sender, _ideaName, _novelty, _descriptionHash, ideaHash, block.timestamp);
        return ideaHash;
    }

    // Returns total number of registered ideas
    function getTotalIdeas() public view returns (uint256) {
        return ideaHashes.length;
    }

    // Compute Merkle Root (simple version)
    function computeMerkleRoot() public view returns (bytes32) {
        require(ideaHashes.length > 0, "No ideas submitted yet");

        bytes32[] memory temp = ideaHashes;
        uint256 len = temp.length;

        while (len > 1) {
            uint256 j = 0;
            for (uint256 i = 0; i < len; i += 2) {
                if (i + 1 < len) {
                    temp[j] = keccak256(abi.encodePacked(temp[i], temp[i + 1]));
                } else {
                    temp[j] = temp[i];
                }
                j++;
            }
            len = j;
        }
        return temp[0];
    }
}
