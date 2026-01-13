import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { getApiKey, setApiKey, clearCache } from './services/afrimarketApi';
import './index.css';

function OptionsPage() {
  const [apiKey, setApiKeyState] = useState('');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getApiKey().then((key) => {
      if (key) {
        setApiKeyState(key);
      }
      setLoading(false);
    });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    await setApiKey(apiKey);
    clearCache();
    
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading) {
    return <div className="options-container">Loading...</div>;
  }

  return (
    <div className="options-container">
      <h1>BRVM Market - Settings</h1>
      
      <form onSubmit={handleSave} className="options-form">
        <div className="form-group">
          <label htmlFor="apiKey">AfriMarket API Key</label>
          <input
            type="text"
            id="apiKey"
            value={apiKey}
            onChange={(e) => setApiKeyState(e.target.value)}
            placeholder="Enter your AfriMarket API key"
            className="form-input"
            required
          />
          <p className="form-help">
            Get your API key from{' '}
            <a href="https://afrimarket.com" target="_blank" rel="noopener noreferrer">
              afrimarket.com
            </a>
          </p>
        </div>

        <button type="submit" className="btn btn-primary">
          Save Settings
        </button>

        {saved && <div className="success-message">Settings saved successfully!</div>}
      </form>

      <div className="info-section">
        <h2>About</h2>
        <p>
          This extension displays real-time BRVM (Bourse Régionale des Valeurs Mobilières) 
          market data using the AfriMarket API.
        </p>
        <p>
          Visit the{' '}
          <a href="https://afrimarket.readthedocs.io/en/latest/" target="_blank" rel="noopener noreferrer">
            AfriMarket documentation
          </a>
          {' '}for more information.
        </p>
      </div>
    </div>
  );
}

const root = document.getElementById('root');

if (root) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <OptionsPage />
    </React.StrictMode>
  );
}
