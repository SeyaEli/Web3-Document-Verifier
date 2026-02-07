import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck, faCircleXmark, faXmark } from '@fortawesome/free-solid-svg-icons';
import './Toast.css';

export default function Toast({ message, type = 'info', onClose }) {
  if (!message) return null;

  return (
    <div className={`toast toast-${type}`}>
      <div className="toast-content">
        {type === 'success' && (
          <FontAwesomeIcon icon={faCircleCheck} className="icon-success" />
        )}
        {type === 'error' && (
          <FontAwesomeIcon icon={faCircleXmark} className="icon-error" />
        )}
        <p className="toast-message">{message}</p>
      </div>
      {onClose && (
        <button onClick={onClose} className="toast-close">
          <FontAwesomeIcon icon={faXmark} />
        </button>
      )}
    </div>
  );
}
