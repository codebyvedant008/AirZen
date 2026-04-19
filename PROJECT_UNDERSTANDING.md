# AirZen Project Understanding

## 1. Project Overview
**App Name:** AirZen
**Target Audience:** Beginners, Health-conscious individuals, Families
**Philosophy:** "The Translucent Sanctuary" – focusing on providing "Zen through Clarity." The app aims to reduce "AQI anxiety" by transforming the traditional, heavy dashboard aesthetic into a digital atmosphere, presenting air quality data through a calming and actionable lens.

## 2. Core Features
*   **Nearby Cleanest Area Recommendation:**
    *   Recommends the cleanest nearby localized area dynamically by calculating the minimum AQI from surrounding stations.
    *   Displayed on an elevated Material Card to draw focus.
*   **Clean Air Score:**
    *   Translates strict AQI numbers into a gamified 0–100 health metric.
    *   Visualized via a "Breath-Meter," a pulsing circular progress gauge.

## 3. Design System & Aesthetics
*   **Color Palette (Rooted in Nature):**
    *   Primary: `#396851` (Sage)
    *   Secondary: `#466370` (Muted Slate)
    *   Tertiary/Warnings: `#845500` (Amber)
    *   Background: `#f7fafc` (Cool, airy neutral)
*   **Core UI Principles:**
    *   *No-Line Rule:* Separation is done via tonal transitions and background shifts, not solid border outlines. 
    *   *Glassmorphism & Depth:* `surface_variant` at 60% opacity with a `20px` blur for overlays; bold textual gradients for CTAs. 
    *   *Elevation:* Usage of tonal layering (`surface`, `surface-container-low`, `surface-container-lowest` as pure white) with soft, tinted ambient shadows for lifted elements.
    *   *Typography:* **Manrope** for authoritative headlines and Display metrics, **Inter** for highly legible functional body reading.
*   **Spacing and Layout:**
    *   Negative space is actively prioritized ("The Breathable Rule") utilizing 16px to 32px of blank space for list grouping, along with asymmetrical margins for an editorial, modern feel.

## 4. Screen Architecture
The project structure dictates (based on the PRD and attached screen assets):
*   **Main Dashboard:** Includes a user greeting, the main Clean Air Score gauge (Breath-Meter), and the Nearby Area Recommendation.
*   **Air Deep Dive:** Includes a detailed list of the 5 cleanest local areas, and historical charts (e.g., Weekly Clean Air Score).
*(Note: Four UI mock-up screens – `screen 1.png` to `screen 4.png` – are provided in the repository to serve as the visual source of truth for these exact flows.)*

## 5. Technical Considerations
*   Implementation logic requires handling states like `Loading`, `Ideal`, and `Error_No_GPS` alongside specific variables (`var_location`, `var_aqi_val`, and `var_zen_score`).
*   Focuses on intentional motion design: specifically the signature pulsing opacity animation (4s duration) mimicking human breathing, and ease-in-out (300ms) transitions for the score gauges.
