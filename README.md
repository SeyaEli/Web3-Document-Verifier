# Web3 Document Verifier API

A secure document verification system with JWT authentication, comprehensive metadata tracking, and blockchain integration.

## Features

### ✅ Phase 1 Complete: Authentication + Document Metadata

- **JWT Authentication**: Secure user registration and login
- **Document Metadata**: Track filename, file type, file size, and upload timestamp
- **User Ownership**: Documents are linked to users with foreign key relationships
- **Document History**: View all documents uploaded by the authenticated user

### ✅ Phase 2 Complete: Blockchain Integration

- **Ethereum/Polygon Support**: Store document hashes on-chain for immutable verification
- **Smart Contract**: Solidity contract for decentralized hash registry
- **On-Chain Verification**: Verify documents against blockchain records
- **Transaction Tracking**: Track blockchain transaction hashes
- **Hybrid Storage**: Database + blockchain for maximum reliability

### ✅ Phase 3 Complete: React Frontend Dashboard

- **Modern React UI**: Built with React 19 and Vite
- **Authentication Flow**: Login/Register with JWT tokens
- **Drag-Drop Upload**: Easy document upload interface
- **Real-time Verification**: Instant document verification results
- **Document Management**: View and manage all uploaded documents
- **Blockchain Interface**: One-click blockchain registration
- **Responsive Design**: Works on desktop and mobile

## API Endpoints

### Authentication

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "password": "SecurePassword123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "john_doe"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "SecurePassword123"
}
```

### Documents (Requires Authentication)

All document endpoints require the `Authorization: Bearer <token>` header.

#### Upload Document
```http
POST /api/documents/upload
Authorization: Bearer <your_jwt_token>
Content-Type: multipart/form-data

file: <your_file>
```

Response:
```json
{
  "message": "Document registered successfully",
  "hash": "ABC123...",
  "fileName": "contract.pdf",
  "fileSize": 245760,
  "createdAt": "2026-02-07T14:30:00Z"
}
```

#### Verify Document
```http
POST /api/documents/verify
Authorization: Bearer <your_jwt_token>
Content-Type: multipart/form-data

file: <your_file>
```

Response:
```json
{
  "hash": "ABC123...",
  "isValid": true,
  "document": {
    "fileName": "contract.pdf",
    "uploadedBy": "john_doe",
    "uploadedAt": "2026-02-07T14:30:00Z"
  }
}
```

#### Get My Documents
```http
GET /api/documents/my-documents
Authorization: Bearer <your_jwt_token>
```

Response:
```json
[
  {
    "id": 1,
    "hash": "ABC123...",
    "fileName": "contract.pdf",
    "fileType": "application/pdf",
    "fileSize": 245760,
    "createdAt": "2026-02-07T14:30:00Z",
    "isOnChain": true,
    "blockchainTxHash": "0x123abc..."
  }
]
```

#### Register Document on Blockchain
```http
POST /api/documents/{id}/register-blockchain
Authorization: Bearer <your_jwt_token>
X-Private-Key: <your_ethereum_private_key>
```

Response:
```json
{
  "message": "Document registered on blockchain",
  "transactionHash": "0x123abc..."
}
```

## Tech Stack

### Backend
- **ASP.NET Core 10.0**
- **Entity Framework Core** with SQLite
- **JWT Bearer Authentication**
- **SHA-256** cryptographic hashing
- **Nethereum** - Ethereum blockchain integration
- **Solidity** smart contracts
- **Swagger/OpenAPI** documentation

### Frontend
- **React 19**
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **CSS-in-JS** - Inline styling

## Getting Started

### Backend Setup

1. **Restore packages**:
   ```bash
   dotnet restore
   ```

2. **Run migrations**:
   ```bash
   dotnet ef database update
   ```

3. **Run the application**:
   ```bash
   dotnet run
   ```
   Backend runs on: `http://localhost:5000`

4. **Access Swagger UI**:
   Navigate to `http://localhost:5000/swagger`

### Frontend Setup

1. **Navigate to client folder**:
   ```bash
   cd client
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```
   Frontend runs on: `http://localhost:3000`

4. **Build for production**:
   ```bash
   npm run build
   ```

## Database Schema

### Users Table
- `Id` (PK)
- `Username` (unique)
- `PasswordHash`
- `CreatedAt`

### DocumentHashes Table
- `Id` (PK)
- `Hash` (SHA-256)
- `FileName`
- `FileType`
- `FileSize`
- `UserId` (FK to Users)
- `CreatedAt`

## Security Features

- Password hashing using SHA-256
- JWT token-based authentication (7-day expiration)
- User-scoped document access
- Foreign key constraints for data integrity

## Next Steps (Portfolio Enhancement)

### Future Enhancements
- Multi-signature document approval workflow
- IPFS integration for actual file storage
- NFT minting for document ownership
- Email notifications for verification events
- API rate limiting and caching
- Document sharing and permissions
- Audit trail and activity logs
- Mobile app (React Native)
- Advanced analytics dashboard

## Configuration

Update `appsettings.json` for production:

```json
{
  "Jwt": {
    "Key": "<your-secret-key-min-32-chars>",
    "Issuer": "Web3DocumentVerifier",
    "Audience": "Web3DocumentVerifierUsers"
  },
  "Blockchain": {
    "RpcUrl": "https://polygon-amoy.g.alchemy.com/v2/YOUR_API_KEY",
    "ContractAddress": "0xYourDeployedContractAddress"
  }
}
```

⚠️ **Important**: 
- Change the JWT secret key before deploying to production!
- Deploy the smart contract and update the ContractAddress
- Use your own RPC provider (Alchemy, Infura, etc.)

## Smart Contract Deployment

1. Install Hardhat or Remix IDE
2. Deploy `Contracts/DocumentRegistry.sol` to Polygon Amoy testnet or mainnet
3. Copy the deployed contract address to `appsettings.json`
4. Fund your wallet with test MATIC for transactions
