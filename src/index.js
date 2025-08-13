import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import * as SDK from 'azure-devops-extension-sdk';
import './styles/styles.css';

// Инициализация SDK — обязательно!
SDK.init();

// Ждём, когда Azure DevOps будет готов принять расширение
SDK.ready().then(() => {
  const container = document.getElementById('root');
  const root = ReactDOM.createRoot(container);
  root.render(<App />);
});