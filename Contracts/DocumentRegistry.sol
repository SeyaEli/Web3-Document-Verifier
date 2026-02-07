// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract DocumentRegistry {
    struct Document {
        string hash;
        address uploader;
        uint256 timestamp;
    }
    
    mapping(string => Document) public documents;
    
    event DocumentRegistered(string hash, address uploader, uint256 timestamp);
    
    function registerDocument(string memory hash) public {
        require(bytes(documents[hash].hash).length == 0, "Document already registered");
        
        documents[hash] = Document({
            hash: hash,
            uploader: msg.sender,
            timestamp: block.timestamp
        });
        
        emit DocumentRegistered(hash, msg.sender, block.timestamp);
    }
    
    function verifyDocument(string memory hash) public view returns (bool exists, address uploader, uint256 timestamp) {
        Document memory doc = documents[hash];
        exists = bytes(doc.hash).length > 0;
        uploader = doc.uploader;
        timestamp = doc.timestamp;
    }
}
