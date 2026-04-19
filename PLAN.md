# AirZen Phased Implementation Plan

This document outlines the phased approach to building the AirZen Web App using **React** and **Vite**, keeping the "Translucent Sanctuary" design principles at the forefront.

## Phase 1: Project Setup & Foundation
**Goal:** Establish the repository, tooling, and the core visual design system.
*   **1.1 Initialization:** Scaffold the app using `npx create-vite@latest airzen --template react` (or `react-swc`). Clear out the boilerplate.
*   **1.2 Global Styles & Tokens:** Set up `index.css` to define our CSS design tokens:
    *   Initialize Color Palette (`--color-primary`, `--color-surface`, etc.).
    *   Set up Typefaces (incorporate `@font-face` or Google Fonts for **Manrope** and **Inter**).
    *   Configure utility tokens for elevation/depth (`none`, `soft-tint` with ambient colors) and rounding (`--radius-xl`, `--radius-md`).
*   **1.3 Helper Classes:** Create core layout classes prioritizing negative margins ("The Breathable Rule") and flex/grid structures that enforce asymmetric editorial design.

## Phase 2: State Management & Core Data Logic
**Goal:** Build the engine that drives the data without touching complex UI yet.
*   **2.1 App State Setup:** Use React Context or basic state hooks to handle app states: `isLoading`, `isIdeal`, `errorNoGPS`.
*   **2.2 Mock Data Integration:** Create mock data arrays (`nearby_locations`) containing fake cities/areas and their `aqi_value`s.
*   **2.3 Business Logic Functions:**
    *   `calculateCleanAirScore(aqi)`: Inverses standard AQI to our 0-100 metric.
    *   `findCleanestArea(locations)`: Uses the `min()` logic to establish the area with the best air quality.
    *   Assign condition labels and color mappings based on the score logic (Mint for good, Amber for moderate, etc.).

## Phase 3: UI Component Architecture
**Goal:** Build the individual pieces ("Building Blocks") according to the `DESIGN.md` rules.
*   **3.1 Base Components:**
    *   `GlassCard`: Component combining `surface-container-low`, 60% opacity, 20px blur, and the 15% opacity ghost-border.
    *   `Typography`: Reusable text components applying *Manrope* (Display) or *Inter* (Body).
    *   `ConditionChip`: Soft background filled chips that reflect the air quality tier.
*   **3.2 The Breath-Meter:**
    *   Build the Hero SVG/CSS Component.
    *   Implement the slow, pulsing 4-second continuous CSS opacity animation to simulate breathing.
    *   Support dynamic background adjustments per the Clean Air Score.

## Phase 4: Page Assembly & Routing
**Goal:** Stitch the components into the requested functional screens.
*   **4.1 Main Dashboard (Screen 1):**
    *   Assemble header ("Good Morning, User").
    *   Integrate the "Breath-Meter" hero component.
    *   Populate the Sub-Hero with the nearest cleanest area card.
*   **4.2 Air Deep Dive (Screen 2):**
    *   List out the top 5 cleanest areas natively with `16px` to `24px` of whitespace in-between.
    *   Implement a visual representation (graph/bar) of the week's historical Clean Air Score.
*   **4.3 Routing:** (Optional depending on strictly SPAs vs Multi-page) Implement simple routing to swap between the dashboard and the deep dive gracefully.

## Phase 5: Polish, Motion, & Optimization
**Goal:** Inject the "Translucent Sanctuary" feel.
*   **5.1 Animation & Transitions:** Introduce ease-in-out (`300ms`) transitions for components loading in and score gauges filling.
*   **5.2 Responsive Layout:** Ensure the heavy negative-space look preserves nicely on mobile web as well as desktop variations, retaining the "lifted" hierarchy principles.
*   **5.3 Audits:** Verify all explicit *Don'ts* are cleared (e.g., verifying no pure blacks `#000000` are used, no harsh 1px borders exist).

## Future Deliverables:
*   Transitioning mock data to live AQI APIs.
*   Adding browser/PWA Geo-Location for dynamic city fetching instead of hardcoding user zones.
