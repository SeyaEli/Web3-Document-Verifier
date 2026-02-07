import { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloudArrowUp, faFileLines, faSpinner } from '@fortawesome/free-solid-svg-icons';
import './FileUploadCard.css';

export default function FileUploadCard({ onUpload, loading }) {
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
    
    await onUpload(file);
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="upload-card">
      <h2 className="card-title">
        <FontAwesomeIcon icon={faCloudArrowUp} className="icon-primary" />
        Upload Document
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
              <FontAwesomeIcon icon={faCloudArrowUp} className="icon-muted icon-huge" />
              <p className="drop-zone-text">Drag & drop your file here</p>
              <p className="drop-zone-subtext">or click to browse</p>
            </div>
          )}
        </div>
        
        <button 
          type="submit" 
          className="upload-btn"
          disabled={loading || !file}
        >
          {loading ? (
            <>
              <FontAwesomeIcon icon={faSpinner} className="spinner" />
              Uploading...
            </>
          ) : (
            'Upload Document'
          )}
        </button>
      </form>
    </div>
  );
}
