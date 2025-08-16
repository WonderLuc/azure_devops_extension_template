import React, { useEffect } from 'react';
import * as SDK from 'azure-devops-extension-sdk';

function Hub() {
  useEffect(async () => {
    await SDK.init();
    await SDK.ready();
     SDK.register(SDK.getContributionId(), function() {
        return {
          // Add any Azure DevOps event handler types here.
            onLoaded: (args) => { console.log(args)},
        };
    });
    // Notify azure that extension successfully loaded and azure may hide the spinner
    SDK.notifyLoadSucceeded();
  }, []);

  return (
    <div>
      <h2>Hello from Azure DevOps Extension!</h2>
      <h3>It's your Hub!</h3>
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

export default Hub;