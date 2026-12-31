import React, { useState } from 'react';
import MobileOnboardingWelcome from '../pages/MobileOnboardingWelcome';
import MobileOnboardingIntro from '../pages/MobileOnboardingIntro';
import MobileAuthPage from '../pages/MobileAuthPage';

export default function MobileOnboardingFlow({ onSkipToRoot, onUserChange }) {
  const [step, setStep] = useState('welcome'); // 'welcome' | 'intro' | 'auth'
  const [authInitialMode, setAuthInitialMode] = useState('login');

  const handleAuthSuccess = (userData, token) => {
    try {
      if (token) {
        localStorage.setItem('meditics_token', token);
      }
      if (userData) {
        localStorage.setItem('meditics_user', JSON.stringify(userData));
      }
    } catch {
      // ignore storage errors
    }

    if (onUserChange) {
      onUserChange(userData);
    }
  };

  if (step === 'welcome') {
    return (
      <MobileOnboardingWelcome
        onGetStarted={() => setStep('intro')}
        onSkip={onSkipToRoot}
      />
    );
  }

  if (step === 'intro') {
    return (
      <MobileOnboardingIntro
        onLoginClick={() => {
          setAuthInitialMode('login');
          setStep('auth');
        }}
        onSignupClick={() => {
          setAuthInitialMode('signup');
          setStep('auth');
        }}
        onSkip={onSkipToRoot}
      />
    );
  }

  return (
    <MobileAuthPage
      initialMode={authInitialMode}
      onBack={() => setStep('intro')}
      onSkipAsGuest={onSkipToRoot}
      onAuthSuccess={handleAuthSuccess}
    />
  );
}
