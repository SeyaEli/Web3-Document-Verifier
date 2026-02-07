import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUser, 
  faPalette, 
  faLink, 
  faBell, 
  faFileLines, 
  faLock, 
  faKey,
  faXmark,
  faGear,
  faCheck,
  faCopy,
  faFileExport,
  faTrash
} from '@fortawesome/free-solid-svg-icons';
import { themes, applyTheme, getCurrentTheme } from '../utils/themes';
import './Settings.css';

export default function Settings({ username, onClose }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [currentTheme, setCurrentTheme] = useState(getCurrentTheme());
  const [settings, setSettings] = useState({
    // Profile
    email: '',
    newPassword: '',
    confirmPassword: '',
    
    // Blockchain
    walletAddress: '',
    defaultNetwork: 'polygon',
    autoRegisterBlockchain: false,
    gasPriority: 'medium',
    
    // Notifications
    emailNotifications: true,
    browserNotifications: false,
    webhookUrl: '',
    
    // Document
    retentionDays: 365,
    autoDelete: false,
    maxFileSize: 10,
    
    // Privacy
    makePublic: false,
    allowSharing: true,
    
    // Display
    dateFormat: 'US',
    timezone: 'UTC',
    itemsPerPage: 10,
  });

  const [message, setMessage] = useState(null);
  const [apiKey, setApiKey] = useState('');

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 4000);
  };

  const handleThemeChange = (themeName) => {
    setCurrentTheme(themeName);
    applyTheme(themeName);
    showMessage('Theme applied successfully!', 'success');
  };

  const handleInputChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = () => {
    if (settings.newPassword && settings.newPassword !== settings.confirmPassword) {
      showMessage('Passwords do not match', 'error');
      return;
    }
    showMessage('Profile updated successfully!', 'success');
  };

  const handleGenerateApiKey = () => {
    const key = 'sk_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    setApiKey(key);
    showMessage('API Key generated!', 'success');
  };

  const handleExportData = () => {
    showMessage('Exporting data...', 'info');
    setTimeout(() => {
      showMessage('Data exported successfully!', 'success');
    }, 1000);
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: faUser },
    { id: 'appearance', label: 'Appearance', icon: faPalette },
    { id: 'blockchain', label: 'Blockchain', icon: faLink },
    { id: 'notifications', label: 'Notifications', icon: faBell },
    { id: 'documents', label: 'Documents', icon: faFileLines },
    { id: 'privacy', label: 'Privacy', icon: faLock },
    { id: 'api', label: 'API', icon: faKey },
  ];

  return (
    <div className="settings-overlay">
      <div className="settings-modal">
        <div className="settings-header">
          <h2 className="settings-title">
            <FontAwesomeIcon icon={faGear} className="icon-primary" />
            Settings
          </h2>
          <button onClick={onClose} className="settings-close">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {message && (
          <div className={`settings-toast settings-toast-${message.type}`}>
            <FontAwesomeIcon 
              icon={message.type === 'success' ? faCheck : faXmark} 
              className={message.type === 'success' ? 'icon-success' : 'icon-error'} 
            />
            <span>{message.text}</span>
          </div>
        )}

        <div className="settings-content">
          <div className="settings-sidebar">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              >
                <FontAwesomeIcon icon={tab.icon} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="settings-panel">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="settings-section">
                <h3 className="section-title">Profile Settings</h3>
                <div className="form-group">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    value={username}
                    disabled
                    className="form-input disabled"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="your@email.com"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">New Password</label>
                  <input
                    type="password"
                    value={settings.newPassword}
                    onChange={(e) => handleInputChange('newPassword', e.target.value)}
                    placeholder="Leave blank to keep current"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm Password</label>
                  <input
                    type="password"
                    value={settings.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    placeholder="Confirm new password"
                    className="form-input"
                  />
                </div>
                <button onClick={handleSaveProfile} className="btn-primary">
                  Save Profile
                </button>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div className="settings-section">
                <h3 className="section-title">Theme Palette</h3>
                <p className="section-description">Choose your favorite color theme</p>
                <div className="theme-grid">
                  {Object.entries(themes).map(([key, theme]) => (
                    <div
                      key={key}
                      onClick={() => handleThemeChange(key)}
                      className={`theme-card ${currentTheme === key ? 'active' : ''}`}
                    >
                      <div
                        className="theme-preview"
                        style={{ background: theme.gradient }}
                      />
                      <div className="theme-name">{theme.name}</div>
                      {currentTheme === key && (
                        <div className="theme-checkmark">
                          <FontAwesomeIcon icon={faCheck} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="form-group">
                  <label className="form-label">Date Format</label>
                  <select
                    value={settings.dateFormat}
                    onChange={(e) => handleInputChange('dateFormat', e.target.value)}
                    className="form-select"
                  >
                    <option value="US">US (MM/DD/YYYY)</option>
                    <option value="EU">EU (DD/MM/YYYY)</option>
                    <option value="ISO">ISO (YYYY-MM-DD)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Items Per Page</label>
                  <input
                    type="number"
                    value={settings.itemsPerPage}
                    onChange={(e) => handleInputChange('itemsPerPage', parseInt(e.target.value))}
                    className="form-input"
                    min="5"
                    max="100"
                  />
                </div>
              </div>
            )}

            {/* Blockchain Tab */}
            {activeTab === 'blockchain' && (
              <div className="settings-section">
                <h3 className="section-title">Blockchain Configuration</h3>
                <div className="form-group">
                  <label className="form-label">Wallet Address</label>
                  <input
                    type="text"
                    value={settings.walletAddress}
                    onChange={(e) => handleInputChange('walletAddress', e.target.value)}
                    placeholder="0x..."
                    className="form-input font-mono"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Default Network</label>
                  <select
                    value={settings.defaultNetwork}
                    onChange={(e) => handleInputChange('defaultNetwork', e.target.value)}
                    className="form-select"
                  >
                    <option value="polygon">Polygon</option>
                    <option value="ethereum">Ethereum</option>
                    <option value="bsc">Binance Smart Chain</option>
                    <option value="avalanche">Avalanche</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Gas Priority</label>
                  <select
                    value={settings.gasPriority}
                    onChange={(e) => handleInputChange('gasPriority', e.target.value)}
                    className="form-select"
                  >
                    <option value="low">Low (Slower, Cheaper)</option>
                    <option value="medium">Medium (Balanced)</option>
                    <option value="high">High (Faster, Expensive)</option>
                  </select>
                </div>
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="autoRegister"
                    checked={settings.autoRegisterBlockchain}
                    onChange={(e) => handleInputChange('autoRegisterBlockchain', e.target.checked)}
                    className="checkbox"
                  />
                  <label htmlFor="autoRegister" className="checkbox-label">
                    Auto-register documents on blockchain after upload
                  </label>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="settings-section">
                <h3 className="section-title">Notification Preferences</h3>
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="emailNotif"
                    checked={settings.emailNotifications}
                    onChange={(e) => handleInputChange('emailNotifications', e.target.checked)}
                    className="checkbox"
                  />
                  <label htmlFor="emailNotif" className="checkbox-label">Email notifications</label>
                </div>
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="browserNotif"
                    checked={settings.browserNotifications}
                    onChange={(e) => handleInputChange('browserNotifications', e.target.checked)}
                    className="checkbox"
                  />
                  <label htmlFor="browserNotif" className="checkbox-label">Browser push notifications</label>
                </div>
                <div className="form-group">
                  <label className="form-label">Webhook URL (Optional)</label>
                  <input
                    type="url"
                    value={settings.webhookUrl}
                    onChange={(e) => handleInputChange('webhookUrl', e.target.value)}
                    placeholder="https://your-webhook.com/endpoint"
                    className="form-input font-mono"
                  />
                  <small className="form-hint">Receive document events via webhook</small>
                </div>
              </div>
            )}

            {/* Documents Tab */}
            {activeTab === 'documents' && (
              <div className="settings-section">
                <h3 className="section-title">Document Settings</h3>
                <div className="form-group">
                  <label className="form-label">Retention Period (Days)</label>
                  <input
                    type="number"
                    value={settings.retentionDays}
                    onChange={(e) => handleInputChange('retentionDays', parseInt(e.target.value))}
                    className="form-input"
                    min="1"
                  />
                  <small className="form-hint">How long to keep documents before auto-deletion</small>
                </div>
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="autoDelete"
                    checked={settings.autoDelete}
                    onChange={(e) => handleInputChange('autoDelete', e.target.checked)}
                    className="checkbox"
                  />
                  <label htmlFor="autoDelete" className="checkbox-label">
                    Auto-delete documents after retention period
                  </label>
                </div>
                <div className="form-group">
                  <label className="form-label">Maximum File Size (MB)</label>
                  <input
                    type="number"
                    value={settings.maxFileSize}
                    onChange={(e) => handleInputChange('maxFileSize', parseInt(e.target.value))}
                    className="form-input"
                    min="1"
                    max="100"
                  />
                </div>
              </div>
            )}

            {/* Privacy Tab */}
            {activeTab === 'privacy' && (
              <div className="settings-section">
                <h3 className="section-title">Privacy & Data</h3>
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="makePublic"
                    checked={settings.makePublic}
                    onChange={(e) => handleInputChange('makePublic', e.target.checked)}
                    className="checkbox"
                  />
                  <label htmlFor="makePublic" className="checkbox-label">
                    Make my documents publicly verifiable
                  </label>
                </div>
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="allowSharing"
                    checked={settings.allowSharing}
                    onChange={(e) => handleInputChange('allowSharing', e.target.checked)}
                    className="checkbox"
                  />
                  <label htmlFor="allowSharing" className="checkbox-label">Allow document sharing</label>
                </div>
                <div className="danger-zone">
                  <h4 className="danger-title">
                    <FontAwesomeIcon icon={faTrash} />
                    Danger Zone
                  </h4>
                  <button onClick={handleExportData} className="btn-secondary">
                    <FontAwesomeIcon icon={faFileExport} />
                    Export All Data
                  </button>
                  <button className="btn-danger">
                    <FontAwesomeIcon icon={faTrash} />
                    Delete Account
                  </button>
                </div>
              </div>
            )}

            {/* API Tab */}
            {activeTab === 'api' && (
              <div className="settings-section">
                <h3 className="section-title">API Access</h3>
                <p className="section-description">
                  Generate API keys for programmatic access to your documents
                </p>
                <button onClick={handleGenerateApiKey} className="btn-primary">
                  <FontAwesomeIcon icon={faKey} />
                  Generate New API Key
                </button>
                {apiKey && (
                  <div className="api-key-box">
                    <code className="api-key">{apiKey}</code>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(apiKey);
                        showMessage('API Key copied!', 'success');
                      }}
                      className="btn-copy"
                    >
                      <FontAwesomeIcon icon={faCopy} />
                      Copy
                    </button>
                  </div>
                )}
                <div className="info-box">
                  <strong>API Documentation:</strong>
                  <p>Use your API key in the Authorization header:</p>
                  <code className="code-block">
                    Authorization: Bearer YOUR_API_KEY
                  </code>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
