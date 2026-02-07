import { useState, useEffect } from 'react';
import { documentService } from '../services/api';
import { applyTheme, getCurrentTheme } from '../utils/themes';
import Header from './Header';
import FileUploadCard from './FileUploadCard';
import FileVerifyCard from './FileVerifyCard';
import DocumentsTable from './DocumentsTable';
import Toast from './Toast';
import Settings from './Settings';
import './Dashboard.css';

export default function Dashboard({ username, onLogout }) {
  const [documents, setDocuments] = useState([]);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifyResult, setVerifyResult] = useState(null);
  const [toast, setToast] = useState(null);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    loadDocuments();
    applyTheme(getCurrentTheme());
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const loadDocuments = async () => {
    try {
      const response = await documentService.getMyDocuments();
      setDocuments(response.data);
    } catch (err) {
      console.error('Failed to load documents', err);
    }
  };

  const handleUpload = async (file) => {
    setUploadLoading(true);
    try {
      await documentService.upload(file);
      setToast({ message: 'Document uploaded successfully!', type: 'success' });
      loadDocuments();
    } catch (err) {
      setToast({ 
        message: `Upload failed: ${err.response?.data || err.message}`, 
        type: 'error' 
      });
    } finally {
      setUploadLoading(false);
    }
  };

  const handleVerify = async (file) => {
    setVerifyLoading(true);
    setVerifyResult(null);
    try {
      const response = await documentService.verify(file);
      setVerifyResult(response.data);
    } catch (err) {
      setToast({ message: 'Verification failed', type: 'error' });
    } finally {
      setVerifyLoading(false);
    }
  };

  const handleBlockchainRegister = async (id) => {
    try {
      // Try without private key first (demo mode)
      const response = await documentService.registerOnBlockchain(id, '');
      
      const msg = response.data.demo 
        ? '✅ Registered on blockchain (Demo Mode - No real blockchain configured)'
        : `✅ Registered on blockchain: ${response.data.transactionHash}`;
      
      setToast({ 
        message: msg, 
        type: 'success' 
      });
      loadDocuments();
    } catch (err) {
      // If it fails, ask for private key
      const privateKey = prompt('Enter your Ethereum private key (or leave empty for demo):');
      
      try {
        const response = await documentService.registerOnBlockchain(id, privateKey || '');
        setToast({ 
          message: `✅ Registered: ${response.data.transactionHash}`, 
          type: 'success' 
        });
        loadDocuments();
      } catch (err2) {
        setToast({ 
          message: `❌ ${err2.response?.data || 'Blockchain registration failed'}`, 
          type: 'error' 
        });
      }
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    onLogout();
  };

  return (
    <div className="dashboard">
      <Header 
        username={username} 
        onLogout={handleLogout}
        onOpenSettings={() => setShowSettings(true)}
      />
      
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {showSettings && (
        <Settings 
          username={username}
          onClose={() => setShowSettings(false)}
        />
      )}
      
      <main className="dashboard-content">
        <div className="action-grid">
          <FileUploadCard onUpload={handleUpload} loading={uploadLoading} />
          <FileVerifyCard 
            onVerify={handleVerify} 
            loading={verifyLoading}
            verifyResult={verifyResult}
          />
        </div>
        
        <DocumentsTable 
          documents={documents}
          onRegisterBlockchain={handleBlockchainRegister}
        />
      </main>
    </div>
  );
}
