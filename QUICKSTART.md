# Quick Start Guide

## Prerequisites
- .NET 10 SDK
- Node.js 18+ and npm
- Git

## 1. Clone & Setup Backend

```bash
# Navigate to project root
cd Web3DocumentVerifier

# Restore .NET packages
dotnet restore

# Apply database migrations
dotnet ef database update

# Run backend (Terminal 1)
dotnet run
```

Backend will run on: **http://localhost:5000**
Swagger UI: **http://localhost:5000/swagger**

## 2. Setup Frontend

```bash
# Open new terminal
# Navigate to client folder
cd client

# Install npm packages
npm install

# Run frontend (Terminal 2)
npm run dev
```

Frontend will run on: **http://localhost:3000**

## 3. Use the Application

### Register Account
1. Open http://localhost:3000
2. Click "Register"
3. Enter username and password
4. Click "Register" button

### Upload Document
1. After login, you'll see the dashboard
2. In "Upload Document" section, click "Choose File"
3. Select any file
4. Click "Upload"
5. Document appears in "My Documents" table

### Verify Document
1. In "Verify Document" section, click "Choose File"
2. Select the same file you uploaded
3. Click "Verify"
4. See validation result with metadata

### Register on Blockchain (Optional)
1. Deploy smart contract (see `Contracts/DEPLOYMENT.md`)
2. Update `appsettings.json` with contract address
3. In document table, click "Register on Blockchain"
4. Enter your Ethereum private key
5. Transaction submitted to blockchain

## Project Structure

```
Web3DocumentVerifier/
├── Controllers/          # API endpoints
├── Services/            # Business logic
├── Models/              # Data models
├── Data/                # Database context
├── Contracts/           # Solidity smart contracts
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   └── services/    # API integration
│   └── package.json
├── appsettings.json     # Configuration
└── README.md
```

## Testing the API (Without Frontend)

Use Swagger UI at http://localhost:5000/swagger

1. **Register**: POST /api/auth/register
2. **Login**: POST /api/auth/login (copy the token)
3. **Authorize**: Click "Authorize" button, paste token
4. **Upload**: POST /api/documents/upload
5. **Verify**: POST /api/documents/verify
6. **List**: GET /api/documents/my-documents

## Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Run `dotnet build` to see errors
- Ensure database file has write permissions

### Frontend won't start
- Delete `node_modules` and run `npm install` again
- Check if port 3000 is available
- Clear npm cache: `npm cache clean --force`

### API calls fail
- Ensure backend is running on port 5000
- Check browser console for CORS errors
- Verify token is stored in localStorage

### Database errors
- Delete `web3documents.db` file
- Run `dotnet ef database update` again

## Production Deployment

### Backend
- Deploy to Azure App Service, AWS, or any .NET hosting
- Update connection string for production database
- Change JWT secret key
- Configure CORS for production domain

### Frontend
- Build: `npm run build`
- Deploy `dist` folder to Netlify, Vercel, or any static host
- Update API_URL in `src/services/api.js`

### Blockchain
- Deploy smart contract to Polygon mainnet
- Update contract address in `appsettings.json`
- Use production RPC URL (Alchemy/Infura)

## Demo Credentials

For testing, you can create any username/password combination.
The system will hash passwords securely.

## Support

- Backend API docs: http://localhost:5000/swagger
- Smart contract guide: `Contracts/DEPLOYMENT.md`
- Frontend README: `client/README.md`

## Features Showcase

✅ JWT Authentication
✅ Document Upload & Verification
✅ Blockchain Integration
✅ Real-time UI Updates
✅ Responsive Design
✅ Secure Password Hashing
✅ RESTful API
✅ Modern React Frontend

Perfect for portfolio demonstrations! 🚀
