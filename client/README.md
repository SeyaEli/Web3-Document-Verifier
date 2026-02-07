# Web3 Document Verifier - React Frontend

Modern React dashboard for document verification with blockchain integration.

## Features

- 🔐 User authentication (Login/Register)
- 📤 Drag-and-drop file upload
- 🔍 Real-time document verification
- 📋 Document history with metadata
- ⛓️ Blockchain registration interface
- 📊 Clean, responsive UI

## Tech Stack

- React 19
- Vite (build tool)
- Axios (API calls)
- CSS-in-JS (inline styles)

## Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

Frontend will run on: http://localhost:3000

### Build for Production
```bash
npm run build
```

## Configuration

The API URL is configured in `src/services/api.js`:
```javascript
const API_URL = 'http://localhost:5000/api';
```

Update this for production deployment.

## Usage

1. **Register/Login**: Create account or login
2. **Upload Document**: Select file and upload
3. **Verify Document**: Upload file to check if it exists
4. **View Documents**: See all your uploaded documents
5. **Blockchain Registration**: Register documents on-chain (requires private key)

## API Integration

The frontend connects to the ASP.NET Core backend:
- Authentication endpoints
- Document upload/verify
- Blockchain registration
- Document listing

## Deployment

### Frontend (Netlify/Vercel)
```bash
npm run build
# Deploy the 'dist' folder
```

### Update API URL
Change `API_URL` in `src/services/api.js` to your production backend URL.

## Screenshots

- Login page with gradient background
- Dashboard with upload/verify sections
- Document table with blockchain status
- Real-time verification results
