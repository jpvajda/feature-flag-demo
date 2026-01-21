import React, { useEffect, useState } from 'react';
import '../styles.css';

const DebugPanel = ({ flags, ldClient, flagValue, showSignUp }) => {
  const [localStorageInfo, setLocalStorageInfo] = useState('');
  const [currentUserKey, setCurrentUserKey] = useState(() => {
    return localStorage.getItem('ld-demo-user-key') || 'demo-user-1';
  });
  const [newUserKey, setNewUserKey] = useState('');

  // Sync current user key from localStorage or URL on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const userKeyFromUrl = urlParams.get('user');
    const storedKey = localStorage.getItem('ld-demo-user-key');
    const currentKey = userKeyFromUrl || storedKey || 'demo-user-1';
    setCurrentUserKey(currentKey);

    // If URL has a user param, save it to localStorage
    if (userKeyFromUrl && userKeyFromUrl !== storedKey) {
      localStorage.setItem('ld-demo-user-key', userKeyFromUrl);
    }
  }, []);

  // Check localStorage for LaunchDarkly cache
  useEffect(() => {
    const checkLocalStorage = () => {
      const ldKeys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.includes('launchdarkly') || key.includes('ld'))) {
          ldKeys.push(`${key}: ${localStorage.getItem(key)}`);
        }
      }
      if (ldKeys.length > 0) {
        setLocalStorageInfo(ldKeys.join('\n'));
      } else {
        setLocalStorageInfo('No LaunchDarkly cache found in localStorage');
      }
    };
    checkLocalStorage();
  }, []);

  // Debug logging
  useEffect(() => {
    console.log('🚩 LaunchDarkly Flag Status:', {
      'signUpFlag2': flags.signUpFlag2,
      'sign_up_flag_2 (old)': flags.sign_up_flag_2,
      'showSignUp': showSignUp,
      'allFlags': flags,
      'ldClientReady': !!ldClient
    });
    console.log('📦 Raw flag value (signUpFlag2):', flags.signUpFlag2);
    console.log('📦 Type of flag value:', typeof flags.signUpFlag2);
    console.log('📦 All available flags:', Object.keys(flags));
  }, [flags, showSignUp, ldClient]);

  // Clear LaunchDarkly cache (but preserve our user key)
  const clearCache = (preserveUserKey = true) => {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        // Clear LaunchDarkly SDK cache keys, but preserve our user key storage
        if (key.includes('launchdarkly') ||
            (key.includes('ld') && key !== 'ld-demo-user-key' && preserveUserKey)) {
          keysToRemove.push(key);
        }
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
    setLocalStorageInfo('Cache cleared! Refresh the page.');
    // Force a refresh to reinitialize LaunchDarkly
    window.location.reload();
  };

  // Change user key to simulate different users
  const changeUserKey = (userKey) => {
    if (!userKey || userKey.trim() === '') {
      alert('Please enter a user key');
      return;
    }
    // Store new user key FIRST (before clearing cache)
    localStorage.setItem('ld-demo-user-key', userKey);
    setCurrentUserKey(userKey);

    // Remove URL parameter if present so localStorage takes precedence
    const url = new URL(window.location);
    if (url.searchParams.has('user')) {
      url.searchParams.delete('user');
      window.history.replaceState({}, '', url);
    }

    // Clear LaunchDarkly cache (preserving the user key we just set)
    clearCache(true);
  };

  // Quick user key switcher for testing
  const switchToRandomUser = () => {
    const randomKey = `demo-user-${Math.floor(Math.random() * 1000)}`;
    changeUserKey(randomKey);
  };

  return (
    <section className="debug-panel">
      <h3>🔍 Feature Flag Debug Info</h3>
      <div className="debug-info">
        <p><strong>Flag Key:</strong> sign_up_flag_2 (accessed as signUpFlag2)</p>
        <p><strong>Flag Value:</strong> {showSignUp ? '✅ TRUE/AVAILABLE' : '❌ FALSE/UNAVAILABLE'}</p>
        <p><strong>Raw Value:</strong> {String(flagValue)} ({typeof flagValue})</p>
        <p><strong>Sign-up Form Visible:</strong> {showSignUp ? '✅ YES' : '❌ NO'}</p>
        <p><strong>LaunchDarkly Connected:</strong> {ldClient ? '✅ YES' : '❌ NO'}</p>
        <p><strong>User Context Key:</strong> {currentUserKey}</p>

        {/* User Key Switcher for Testing */}
        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid rgba(192, 192, 192, 0.2)' }}>
          <p style={{ marginBottom: '10px', fontSize: '13px', color: '#c0c0c0' }}>
            <strong>🧪 Test Different Users (50/50 Rollout):</strong>
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              type="text"
              placeholder="Enter user key (e.g., demo-user-2)"
              value={newUserKey}
              onChange={(e) => setNewUserKey(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  changeUserKey(newUserKey);
                }
              }}
              style={{
                flex: '1',
                minWidth: '200px',
                padding: '8px 12px',
                background: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid rgba(192, 192, 192, 0.3)',
                borderRadius: '6px',
                color: '#ffffff',
                fontSize: '13px'
              }}
            />
            <button
              onClick={() => changeUserKey(newUserKey)}
              style={{
                padding: '8px 16px',
                background: 'rgba(76, 175, 80, 0.2)',
                border: '1px solid rgba(76, 175, 80, 0.4)',
                borderRadius: '6px',
                color: '#4caf50',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: '600'
              }}
            >
              Switch User
            </button>
            <button
              onClick={switchToRandomUser}
              style={{
                padding: '8px 16px',
                background: 'rgba(33, 150, 243, 0.2)',
                border: '1px solid rgba(33, 150, 243, 0.4)',
                borderRadius: '6px',
                color: '#2196f3',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: '600'
              }}
            >
              🎲 Random User
            </button>
          </div>
          <p style={{ marginTop: '10px', fontSize: '12px', color: '#808080', fontStyle: 'italic' }}>
            💡 Each user key gets a consistent flag value. Try different keys to see the 50/50 split!
            <br />• Use incognito mode or different browsers for true isolation
            <br />• Or use URL parameter: <code style={{ background: 'rgba(0,0,0,0.3)', padding: '2px 4px', borderRadius: '3px' }}>?user=demo-user-5</code>
          </p>
        </div>
        {!showSignUp && (
          <p className="debug-warning">
            ⚠️ <strong>Note:</strong> Flag is ON but form is hidden. Current value: "{String(flagValue)}" ({typeof flagValue})
            <br />• If value is "Unavailable", the flag variation is working but you're in the unavailable group
            <br />• If value is false/null/undefined, check localStorage cache or flag configuration
            <br />• Flag should return boolean `true` or string `"Available"` to show the form
          </p>
        )}
        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid rgba(192, 192, 192, 0.2)' }}>
          <p style={{ marginBottom: '10px', fontSize: '13px', color: '#c0c0c0' }}>
            <strong>LocalStorage Cache:</strong>
          </p>
          <pre style={{
            fontSize: '11px',
            color: '#808080',
            background: 'rgba(0, 0, 0, 0.3)',
            padding: '8px',
            borderRadius: '4px',
            overflow: 'auto',
            maxHeight: '100px'
          }}>
            {localStorageInfo || 'Checking...'}
          </pre>
          <button
            onClick={clearCache}
            className="clear-cache-button"
            style={{
              marginTop: '10px',
              padding: '8px 16px',
              background: 'rgba(255, 193, 7, 0.2)',
              border: '1px solid rgba(255, 193, 7, 0.4)',
              borderRadius: '6px',
              color: '#ffc107',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            🗑️ Clear LaunchDarkly Cache & Refresh
          </button>
        </div>
        <p className="debug-instructions">
          💡 <strong>Testing 50/50 Rollout:</strong> Use the user switcher above to test different users.
          Each unique user key will consistently get either "Available" or "Unavailable" based on LaunchDarkly's percentage rollout algorithm.
        </p>
      </div>
    </section>
  );
};

export default DebugPanel;
