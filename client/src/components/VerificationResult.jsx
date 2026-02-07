import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck, faCircleXmark, faUser, faClock, faLink, faFileLines } from '@fortawesome/free-solid-svg-icons';
import './VerificationResult.css';

export default function VerificationResult({ result }) {
  const isValid = result?.isValid;
  const document = result?.document;

  return (
    <div className={`verification-result ${isValid ? 'valid' : 'invalid'}`}>
      <div className="result-header">
        {isValid ? (
          <>
            <FontAwesomeIcon icon={faCircleCheck} className="icon-success icon-large" />
            <h3 className="result-title">Valid Document</h3>
          </>
        ) : (
          <>
            <FontAwesomeIcon icon={faCircleXmark} className="icon-error icon-large" />
            <h3 className="result-title">Invalid Document</h3>
          </>
        )}
      </div>
      
      {document && (
        <div className="result-details">
          <div className="detail-row">
            <div className="detail-label">
              <FontAwesomeIcon icon={faFileLines} />
              <span>File</span>
            </div>
            <div className="detail-value">{document.fileName}</div>
          </div>
          
          <div className="detail-row">
            <div className="detail-label">
              <FontAwesomeIcon icon={faUser} />
              <span>Uploaded by</span>
            </div>
            <div className="detail-value">{document.uploadedBy}</div>
          </div>
          
          <div className="detail-row">
            <div className="detail-label">
              <FontAwesomeIcon icon={faClock} />
              <span>Date</span>
            </div>
            <div className="detail-value">
              {new Date(document.uploadedAt).toLocaleString()}
            </div>
          </div>
          
          {document.isOnChain && (
            <div className="detail-row blockchain">
              <div className="detail-label">
                <FontAwesomeIcon icon={faLink} />
                <span>Blockchain</span>
              </div>
              <div className="detail-value font-mono">
                {document.blockchainTxHash?.substring(0, 16)}...
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
