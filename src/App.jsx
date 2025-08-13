import React, { useEffect } from 'react';
import * as SDK from 'azure-devops-extension-sdk';

function App() {
  useEffect(() => {
    // Сообщаем, что расширение успешно загружено и готово к работе
    SDK.notifyLoadSucceeded();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Segoe UI', maxWidth: '800px' }}>
      <h2>Hello from Azure DevOps Extension!</h2>
      <p>This extension is built with:</p>
      <ul>
        <li>React (JavaScript)</li>
        <li>Webpack (build only)</li>
        <li>azure-devops-extension-sdk</li>
      </ul>
      <p>✅ SDK.init() and notifyLoadSucceeded() are correctly used.</p>
    </div>
  );
}

export default App;