import { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHalved, faFileLines, faSpinner } from '@fortawesome/free-solid-svg-icons';
import VerificationResult from './VerificationResult';
import './FileVerifyCard.css';

export default function FileVerifyCard({ onVerify, loading, verifyResult }) {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    
    await onVerify(file);
  };

  return (
    <div className="verify-card">
      <h2 className="card-title">
        <FontAwesomeIcon icon={faShieldHalved} className="icon-primary" />
        Verify Document
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div
          className={`drop-zone ${isDragging ? 'dragging' : ''} ${file ? 'has-file' : ''}`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileChange}
            className="file-input-hidden"
            disabled={loading}
          />
          
          {file ? (
            <div className="file-preview">
              <FontAwesomeIcon icon={faFileLines} className="icon-primary icon-large" />
              <p className="file-name">{file.name}</p>
              <p className="file-size">{(file.size / 1024).toFixed(2)} KB</p>
            </div>
          ) : (
            <div className="drop-zone-content">
              <FontAwesomeIcon icon={faShieldHalved} className="icon-muted icon-huge" />
              <p className="drop-zone-text">Drag & drop to verify</p>
              <p className="drop-zone-subtext">or click to browse</p>
            </div>
          )}
        </div>
        
        <button 
          type="submit" 
          className="verify-btn"
          disabled={loading || !file}
        >
          {loading ? (
            <>
              <FontAwesomeIcon icon={faSpinner} className="spinner" />
              Verifying...
            </>
          ) : (
            'Verify Document'
          )}
        </button>
      </form>
      
      {verifyResult && <VerificationResult result={verifyResult} />}
    </div>
  );
}
