import React from 'react';
import { getSortedLocations, calculateCleanAirScore, getConditionData } from '../utils/airZenLogic';

export default function LocationList({ locations }) {
  const sorted = getSortedLocations(locations);

  return (
    <div style={{ marginTop: '40px' }}>
      <h2 className="headline-lg" style={{ marginBottom: '24px' }}>Deep Dive</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {sorted.map(loc => {
          const score = calculateCleanAirScore(loc.aqi_value);
          const condition = getConditionData(score);
          
          return (
            <div key={loc.id} className="glass-container" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 className="label-md" style={{ fontSize: '1.1rem' }}>{loc.location_name}</h4>
                <p className="body-sm" style={{ color: 'var(--color-secondary)' }}>AQI: {loc.aqi_value}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="display-md" style={{ fontSize: '1.75rem', color: 'var(--color-primary)' }}>{score}</span>
                <div style={{ 
                  fontSize: '0.75rem', 
                  backgroundColor: condition.colorVar, 
                  padding: '4px 12px', 
                  borderRadius: 'var(--radius-full)',
                  marginTop: '4px',
                  fontWeight: '600',
                  color: 'var(--color-on-surface)'
                }}>
                  {condition.label}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}
