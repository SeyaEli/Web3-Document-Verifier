import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileLines, faClock, faLink } from '@fortawesome/free-solid-svg-icons';
import './DocumentsTable.css';

export default function DocumentsTable({ documents, onRegisterBlockchain }) {
  return (
    <div className="documents-section">
      <div className="section-header">
        <h2 className="section-title">
          <FontAwesomeIcon icon={faFileLines} className="icon-primary" />
          My Documents
          <span className="document-count">{documents.length}</span>
        </h2>
      </div>
      
      {documents.length === 0 ? (
        <div className="empty-state">
          <FontAwesomeIcon icon={faFileLines} className="icon-muted icon-huge" />
          <p className="empty-text">No documents uploaded yet</p>
          <p className="empty-subtext">Upload your first document to get started</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="documents-table">
            <thead>
              <tr>
                <th>File Name</th>
                <th>Size</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id}>
                  <td>
                    <div className="file-cell">
                      <FontAwesomeIcon icon={faFileLines} className="icon-muted" />
                      <span className="file-name">{doc.fileName}</span>
                    </div>
                  </td>
                  <td className="size-cell">
                    {(doc.fileSize / 1024).toFixed(2)} KB
                  </td>
                  <td>
                    <div className="date-cell">
                      <FontAwesomeIcon icon={faClock} className="icon-muted icon-sm" />
                      {new Date(doc.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td>
                    {doc.isOnChain ? (
                      <span className="badge badge-success">
                        <FontAwesomeIcon icon={faLink} />
                        On-Chain
                      </span>
                    ) : (
                      <span className="badge badge-neutral">
                        Off-Chain
                      </span>
                    )}
                  </td>
                  <td>
                    {!doc.isOnChain ? (
                      <button
                        onClick={() => onRegisterBlockchain(doc.id)}
                        className="action-btn"
                      >
                        Register on Blockchain
                      </button>
                    ) : (
                      <span className="text-muted text-sm">Registered</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
