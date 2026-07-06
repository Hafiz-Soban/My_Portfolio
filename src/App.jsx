import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ReactLenis } from 'lenis/react';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { ScrollIndicator } from './components/ScrollIndicator';
import { CustomCursor } from './components/CustomCursor';
import { ParticleBackground } from './components/ParticleBackground';
import { LoadingScreen } from './components/LoadingScreen';
import { ErrorBoundary } from './components/ErrorBoundary';

export const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <ErrorBoundary>
      {/* Pre-loader Counter Splash Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      {/* Inertia Smooth Scroll Wrapper */}
      <ReactLenis root>
        <div className="relative min-h-screen">
          {/* Scroll progress indicators */}
          <ScrollIndicator />

          {/* Mouse follow glowing cursor circles */}
          <CustomCursor />

          {/* Interactive particles background canvas */}
          <ParticleBackground />

          {/* Page Routing */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </ReactLenis>
    </ErrorBoundary>
  );
};

export default App;
