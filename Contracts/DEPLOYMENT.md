# Smart Contract Deployment Guide

## Prerequisites
- MetaMask wallet with MATIC tokens
- Remix IDE (https://remix.ethereum.org) or Hardhat

## Using Remix IDE (Easiest)

1. **Open Remix**: Go to https://remix.ethereum.org

2. **Create Contract File**:
   - Create new file: `DocumentRegistry.sol`
   - Copy the contract code from `Contracts/DocumentRegistry.sol`

3. **Compile**:
   - Select Solidity Compiler (0.8.x)
   - Click "Compile DocumentRegistry.sol"

4. **Deploy**:
   - Go to "Deploy & Run Transactions"
   - Select "Injected Provider - MetaMask"
   - Choose network: Polygon Amoy Testnet
   - Click "Deploy"
   - Confirm transaction in MetaMask

5. **Copy Contract Address**:
   - After deployment, copy the contract address
   - Update `appsettings.json` with this address

## Network Configuration

### Polygon Amoy Testnet
- Network Name: Polygon Amoy
- RPC URL: https://rpc-amoy.polygon.technology/
- Chain ID: 80002
- Currency: MATIC
- Block Explorer: https://amoy.polygonscan.com/

### Get Test MATIC
- Faucet: https://faucet.polygon.technology/

## Verify Contract (Optional)
1. Go to Polygonscan
2. Find your contract
3. Click "Verify and Publish"
4. Upload source code

## Testing

Test the contract using Remix:
```solidity
// Register a document
registerDocument("ABC123HASH")

// Verify a document
verifyDocument("ABC123HASH")
```

## Production Deployment

For mainnet:
1. Use Polygon Mainnet instead of Amoy
2. Ensure you have real MATIC for gas fees
3. Consider using a hardware wallet
4. Audit the contract before deployment
