# Design System Specification

## 1. Overview & Creative North Star
The North Star for this design system is **"The Translucent Sanctuary."** 

Unlike traditional data-heavy utility apps that feel rigid and industrial, this system treats air quality data as a living, breathing element. We move away from the "dashboard" aesthetic and toward a "digital atmosphere." The experience is defined by **intentional asymmetry, overlapping organic layers, and high-contrast typography scales** that prioritize legibility while maintaining a sense of editorial calm. 

The goal is to provide "Zen through Clarity." We achieve this by utilizing immense negative space—allowing the layout to "inhale"—and using subtle motion and depth to guide the user’s eye toward actionable insights without causing cognitive fatigue.

---

## 2. Colors: Tonal Atmosphere
The palette is rooted in nature. We avoid harsh blacks and stark whites in favor of soft, tinted neutrals and muted botanical tones.

### Core Palette (Material Token Mapping)
*   **Primary (`#396851`):** A sophisticated Sage. Used for core brand moments and primary actions.
*   **Secondary (`#466370`):** Muted Slate. Used for grounding elements and secondary information.
*   **Tertiary (`#845500`):** Amber. Reserved for "Actionable" warnings or moderate air quality alerts.
*   **Surface / Background (`#f7fafc`):** A cool, airy neutral that provides the canvas for the sanctuary.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section content. Boundaries must be defined solely through background color shifts or tonal transitions. To separate a section, use `surface-container-low` against a `surface` background. The "edge" is found in the color change, not a stroke.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper or frosted glass.
*   **Level 1 (Base):** `surface`
*   **Level 2 (In-page content):** `surface-container-low`
*   **Level 3 (Interactive cards):** `surface-container-lowest` (pure white) to provide a "lifted" appearance.

### The Glass & Gradient Rule
To achieve a premium, custom feel:
*   **Glassmorphism:** Use `surface_variant` at 60% opacity with a `20px` backdrop blur for floating navigation bars or overlays.
*   **Signature Textures:** Main CTAs or Hero Metric backgrounds should utilize a subtle linear gradient from `primary` to `primary_container` (Top-Left to Bottom-Right) to add "soul" and depth.

---

## 3. Typography: Editorial Authority
We utilize a pairing of **Manrope** (for character and scale) and **Inter** (for technical precision).

*   **Display & Headlines (Manrope):** These are the "voice" of the app. Use `display-md` (2.75rem) for the primary AQI metric. The tight tracking and geometric curves of Manrope convey a modern, trustworthy authority.
*   **Body & Labels (Inter):** Used for all functional reading. Inter’s high x-height ensures readability even at `body-sm` (0.75rem) for sensor details.
*   **Hierarchy Logic:** Always maintain a minimum 2-step jump in the type scale between a headline and its subtext to ensure an editorial, high-contrast look (e.g., Pair a `headline-lg` with a `body-md`).

---

## 4. Elevation & Depth: Tonal Layering
Traditional shadows are often "dirty." In this system, we use light and color to create depth.

*   **The Layering Principle:** Stack containers. A `surface-container-lowest` card placed on a `surface-container-low` background creates a natural lift.
*   **Ambient Shadows:** When a float is required, use a shadow color tinted with the brand’s `on-surface` color.
    *   *Values:* `X: 0, Y: 8, Blur: 24, Spread: -4, Opacity: 6%`.
*   **The "Ghost Border" Fallback:** If a container lacks sufficient contrast, use the `outline-variant` token at **15% opacity**. Never use a 100% opaque border.
*   **Soft Roundedness:**
    *   **Large Components (Cards):** `xl` (1.5rem / 24px)
    *   **Medium Components (Buttons):** `md` (0.75rem / 12px)
    *   **Small Components (Chips):** `full` (9999px)

---

## 5. Components: The Building Blocks

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary_container`) with `on_primary_container` text. 24px horizontal padding.
*   **Secondary:** No fill. `ghost-border` (15% opacity) and `primary` text.
*   **Tertiary:** Text-only, bold `label-md` with an icon.

### Cards & Lists (The "Breathable" Rule)
*   **Prohibition:** No divider lines. Use `16px` or `24px` of vertical white space to separate list items.
*   **Visual Grouping:** Group related sensor data (PM2.5, Humidity) inside a single `surface-container-low` parent with `xl` corner radius.

### Input Fields
*   **Style:** Minimalist. No bottom line or box. Use a subtle `surface-container-high` background with `md` rounded corners. Helper text should always be `label-sm`.

### Context-Specific Components
*   **The Breath-Meter:** A circular progress element using `primary_fixed_dim` with a slow, pulsing opacity animation (4s duration) to mimic human breathing.
*   **Condition Chips:** Use the full color logic:
    *   *Good:* Mint (#E8F5E9)
    *   *Moderate:* Amber (#FFF8E1)
    *   *Unhealthy:* Deep Orange (#FBE9E7)
    *   *Note:* Use these as soft background fills for chips, not for text color.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical margins. For example, a 24px left margin and a 32px right margin for hero text to create a custom editorial feel.
*   **Do** use `display-lg` for single-word emotional cues (e.g., "Breathe," "Fresh," "Alert").
*   **Do** prioritize white space over information density. If a screen feels full, it is wrong.

### Don't:
*   **Don't** use pure black `#000000`. Use `on_surface` (#2b3437) for all dark text.
*   **Don't** use hard-edged shadows. If you can see where the shadow starts, it is too heavy.
*   **Don't** use standard Material dividers. If you need a break, use a `surface-dim` background block or 32px of empty space.