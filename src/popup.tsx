import React from 'react';
import ReactDOM from 'react-dom/client';
import { MarketDataDisplay } from './components/MarketDataDisplay';
import './index.css';

const root = document.getElementById('root');

if (root) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <MarketDataDisplay />
    </React.StrictMode>
  );
}
