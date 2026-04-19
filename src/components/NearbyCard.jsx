import React from 'react';

export default function NearbyCard({ cleanestArea }) {
  if (!cleanestArea) return null;
  
  return (
    <div className="lifted-card">
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
        <span style={{ fontSize: '1.5rem', marginRight: '8px' }}>✨</span>
        <h3 className="headline-lg" style={{ fontSize: '1.25rem' }}>Breathe easier here</h3>
      </div>
      <p className="body-md" style={{ color: 'var(--color-secondary)', lineHeight: '1.6' }}>
        The cleanest nearby area is <strong style={{ color: 'var(--color-primary)' }}>{cleanestArea.location_name}</strong> with an AQI of {cleanestArea.aqi_value}.
      </p>
    </div>
  );
}
