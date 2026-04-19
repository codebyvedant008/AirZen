import React from 'react';
import './BreathMeter.css';
import { calculateCleanAirScore, getConditionData } from '../utils/airZenLogic';

export default function BreathMeter({ currentAqi }) {
  const score = calculateCleanAirScore(currentAqi);
  const condition = getConditionData(score);

  return (
    <div className="breath-meter-container">
      <div className="breath-circle" style={{ backgroundColor: condition.colorVar }}></div>
      <div className="breath-circle-inner" style={{ backgroundColor: condition.colorVar }}></div>
      <div className="breath-content">
        <h2 className="display-lg" style={{ color: 'var(--color-primary)' }}>{score}</h2>
        <p className="label-md">Clean Air Score</p>
        <span style={{ 
          marginTop: '8px', 
          display: 'inline-block',
          padding: '4px 16px',
          borderRadius: 'var(--radius-full)',
          backgroundColor: condition.colorVar,
          color: 'var(--color-on-surface)',
          fontWeight: 600
        }}>
          {condition.label}
        </span>
      </div>
    </div>
  );
}
