import React from 'react';
import { useFlags, useLDClient } from 'launchdarkly-react-client-sdk';
import Header from './components/Header';
import Footer from './components/Footer';
import SignUp from './components/SignUp';
import DebugPanel from './components/DebugPanel';
import './styles.css';

function App() {
  const flags = useFlags();
  const ldClient = useLDClient();
  // Handle both boolean and string variations ("Available"/"Unavailable")
  // LaunchDarkly SDK converts flag keys to camelCase: sign_up_flag_2 -> signUpFlag2
  const flagValue = flags.signUpFlag2;
  const showSignUp = flagValue === true || flagValue === 'Available' || flagValue === 'available';

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <section className="hero">
          <h1 className="hero-title">Feature Flags Made Simple</h1>
          <p className="hero-subtitle">
            Flags4Sale provides powerful feature flag management to help you ship faster,
            reduce risk, and deliver better software.
          </p>
          <div className="hero-features">
            <div className="feature-card">
              <h3>🚀 Rapid Deployment</h3>
              <p>Deploy features instantly without code changes</p>
            </div>
            <div className="feature-card">
              <h3>🎯 Targeted Rollouts</h3>
              <p>Control who sees what, when they see it</p>
            </div>
            <div className="feature-card">
              <h3>📊 Real-time Analytics</h3>
              <p>Track feature performance and user engagement</p>
            </div>
          </div>
        </section>

        {showSignUp && (
          <section className="signup-section">
            <SignUp />
          </section>
        )}

        <section className="debug-section">
          <DebugPanel
            flags={flags}
            ldClient={ldClient}
            flagValue={flagValue}
            showSignUp={showSignUp}
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
