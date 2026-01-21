import React from 'react';
import ReactDOM from 'react-dom/client';
import { asyncWithLDProvider } from 'launchdarkly-react-client-sdk';
import App from './App';
import './styles.css';

(async () => {
  // Set clientSideID to your own Client-side ID. You can find this in
  // your LaunchDarkly portal under Account settings / Projects
  // For demo purposes, you'll need to set this as an environment variable
  const clientSideID = import.meta.env.VITE_LAUNCHDARKLY_CLIENT_SIDE_ID || '';

  // Get user key from localStorage or URL parameter, default to demo-user-1
  const urlParams = new URLSearchParams(window.location.search);
  const userKeyFromUrl = urlParams.get('user');
  const storedUserKey = localStorage.getItem('ld-demo-user-key');
  const userKey = userKeyFromUrl || storedUserKey || 'demo-user-1';

  // Store the user key for persistence
  if (!storedUserKey && !userKeyFromUrl) {
    localStorage.setItem('ld-demo-user-key', userKey);
  }

  const context = {
    kind: 'user',
    key: userKey,
    // You can add more context attributes here for targeting
    // name: 'Demo User',
    // email: 'demo@example.com',
  };

  const LDProvider = await asyncWithLDProvider({
    clientSideID,
    context,
    options: {
      // Set timeout for initialization (in milliseconds)
      timeout: 5000,
    },
  });

  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(
    <React.StrictMode>
      <LDProvider>
        <App />
      </LDProvider>
    </React.StrictMode>
  );
})();
