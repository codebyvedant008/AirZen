import React, { useState } from 'react';
import './index.css';
import { MOCK_LOCATIONS, findCleanestArea } from './utils/airZenLogic';
import BreathMeter from './components/BreathMeter';
import NearbyCard from './components/NearbyCard';
import LocationList from './components/LocationList';

function App() {
  const [currentCity] = useState("Mumbai"); // Base User Location Profile
  const [currentAqi] = useState(120); // Base dummy AQI
  
  const cleanestArea = findCleanestArea(MOCK_LOCATIONS);

  return (
    <div className="asymmetric-margin" style={{ marginTop: '2.5rem', paddingBottom: '5rem' }}>
      {/* Header Array */}
      <header style={{ marginBottom: '40px' }}>
        <h1 className="display-md">Good Morning.</h1>
        <p className="body-md" style={{ color: 'var(--color-secondary)', marginTop: '8px' }}>Breathe deep in {currentCity}.</p>
      </header>

      {/* Main Dashboard -> Breath-Meter Hero */}
      <section style={{ marginBottom: '48px' }}>
        <BreathMeter currentAqi={currentAqi} />
      </section>

      {/* Main Dashboard -> Nearby Recommendation Card */}
      <section>
        <NearbyCard cleanestArea={cleanestArea} />
      </section>

      {/* Air Deep Dive -> 5 Cleanest Location List Elements */}
      <section>
        <LocationList locations={MOCK_LOCATIONS} />
      </section>
    </div>
  );
}

export default App;
