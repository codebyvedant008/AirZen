// Mocks the nearby locations data.
export const MOCK_LOCATIONS = [
  { id: 1, location_name: 'Bandra', aqi_value: 85 },
  { id: 2, location_name: 'Powai', aqi_value: 42 },
  { id: 3, location_name: 'Colaba', aqi_value: 110 },
  { id: 4, location_name: 'Juhu', aqi_value: 65 },
  { id: 5, location_name: 'Andheri', aqi_value: 155 },
];

/**
 * Inverse logic: Converts real AQI (0-500) to a 0-100 Clean Air Score.
 */
export function calculateCleanAirScore(aqi) {
  if (aqi <= 50) return Math.floor(100 - (aqi * 0.2)); 
  if (aqi <= 100) return Math.floor(89 - ((aqi - 50) * 0.38)); 
  if (aqi <= 150) return Math.floor(69 - ((aqi - 100) * 0.38)); 
  if (aqi <= 200) return Math.floor(49 - ((aqi - 150) * 0.38)); 
  if (aqi <= 300) return Math.floor(29 - ((aqi - 200) * 0.19)); 
  return Math.max(0, Math.floor(9 - ((aqi - 300) * 0.1)));
}

/**
 * Returns the condition theme details based on score
 */
export function getConditionData(score) {
  if (score >= 90) return { label: 'Excellent', colorVar: 'var(--color-condition-good)' };
  if (score >= 70) return { label: 'Good', colorVar: '#F1F8E9' }; // Light Green fallback
  if (score >= 50) return { label: 'Moderate', colorVar: 'var(--color-condition-moderate)' };
  if (score >= 30) return { label: 'Poor', colorVar: 'var(--color-condition-unhealthy)' };
  if (score >= 10) return { label: 'Very Poor', colorVar: '#F3E5F5' }; // Purple fallback
  return { label: 'Hazardous', colorVar: '#ECEFF1' }; // Slate fallback
}

/**
 * Returns the location object with the lowest AQI
 */
export function findCleanestArea(locations) {
  if (!locations || locations.length === 0) return null;
  return locations.reduce((prev, curr) => (prev.aqi_value < curr.aqi_value ? prev : curr));
}

/**
 * Sorts locations by cleanest first
 */
export function getSortedLocations(locations) {
  return [...locations].sort((a, b) => a.aqi_value - b.aqi_value);
}
