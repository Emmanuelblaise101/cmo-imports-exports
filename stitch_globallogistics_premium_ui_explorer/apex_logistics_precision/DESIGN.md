---
name: Apex Logistics Precision
colors:
  surface: '#fbf8fc'
  surface-dim: '#dbd9dd'
  surface-bright: '#fbf8fc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f7'
  surface-container: '#efedf1'
  surface-container-high: '#e9e7eb'
  surface-container-highest: '#e4e2e5'
  on-surface: '#1b1b1e'
  on-surface-variant: '#44464e'
  inverse-surface: '#303033'
  inverse-on-surface: '#f2f0f4'
  outline: '#75777f'
  outline-variant: '#c5c6cf'
  surface-tint: '#4c5e86'
  primary: '#00081e'
  on-primary: '#ffffff'
  primary-container: '#0a1f44'
  on-primary-container: '#7687b2'
  inverse-primary: '#b4c6f4'
  secondary: '#b7131a'
  on-secondary: '#ffffff'
  secondary-container: '#db322f'
  on-secondary-container: '#fffbff'
  tertiary: '#150500'
  on-tertiary: '#ffffff'
  tertiary-container: '#391700'
  on-tertiary-container: '#b37c59'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d9e2ff'
  primary-fixed-dim: '#b4c6f4'
  on-primary-fixed: '#041a3f'
  on-primary-fixed-variant: '#34466d'
  secondary-fixed: '#ffdad6'
  secondary-fixed-dim: '#ffb4ac'
  on-secondary-fixed: '#410002'
  on-secondary-fixed-variant: '#93000d'
  tertiary-fixed: '#ffdbc7'
  tertiary-fixed-dim: '#f8b992'
  on-tertiary-fixed: '#311300'
  on-tertiary-fixed-variant: '#673c1e'
  background: '#fbf8fc'
  on-background: '#1b1b1e'
  surface-variant: '#e4e2e5'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 64px
    fontWeight: '800'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  section-gap: 96px
---

## Brand & Style

This design system is engineered for the high-stakes world of global logistics, where precision, speed, and absolute reliability are the primary currencies. The aesthetic follows a **Corporate / Modern** movement, blending the institutional weight of traditional shipping giants with the streamlined efficiency of modern technology platforms.

The UI evokes an emotional response of "controlled momentum"—it feels fast but never frantic. By utilizing significant whitespace and a structured grid, we communicate an "agency-quality" polish that appeals to enterprise stakeholders and international partners. The visual language is international, professional, and uncompromisingly clean.

## Colors

The palette is anchored by **Navy Blue**, representing stability and the vast reach of maritime and air networks. **Bright Red** is used surgically as an accent to denote action, urgency, and precision—it guides the eye to critical conversion points and status indicators without overwhelming the professional core.

Neutral tones of **Light Gray** are used to create subtle section breaks and background depth, ensuring the primary navy and white surfaces remain crisp. Text follows a strict hierarchy of **Dark Gray** for readability and **Soft Gray** for auxiliary data.

## Typography

**Manrope** is the sole typeface for this design system, chosen for its modern, geometric construction and exceptional legibility across digital interfaces. 

Headlines use heavy weights (700-800) and tight letter-spacing to create a sense of authority and impact. The "Display" scale is reserved for hero sections and high-impact messaging. Labels and auxiliary text utilize uppercase styling and increased tracking to maintain a technical, "data-driven" aesthetic common in logistics manifests and tracking interfaces.

## Layout & Spacing

The layout is built on a **12-column fixed grid** for desktop, ensuring content remains centered and readable on ultra-wide monitors. We employ a generous spacing rhythm based on an 8px scale to maintain an open, premium feel.

- **Desktop:** 12 columns with 24px gutters. Section vertical spacing is aggressive (96px+) to allow the design to breathe.
- **Tablet:** 8 columns with 16px margins.
- **Mobile:** 4 columns with 16px margins. 

Layouts should favor asymmetrical alignments for service cards and imagery to suggest movement and modern "agency" styling.

## Elevation & Depth

Visual hierarchy is established through **Ambient Shadows** and **Tonal Layering**. We avoid harsh borders in favor of soft, diffused shadows that lift components off the Light Gray background.

- **Level 1 (Cards/Inputs):** Subtle 4px blur, 5% opacity Navy shadow.
- **Level 2 (Hover states/Dropdowns):** 12px blur, 8% opacity Navy shadow.
- **Level 3 (Modals/Overlays):** 24px blur, 12% opacity Navy shadow.

Backdrop blurs (10px) are used on the sticky navigation bar to maintain a sense of place as the user scrolls through high-impact imagery.

## Shapes

The shape language uses **Level 2 (Rounded)** settings to soften the corporate edge while maintaining a professional structure. 

- **Standard Components:** 8px (0.5rem) radius for buttons and input fields.
- **Cards & Containers:** 16px (1rem) radius for service cards and large content blocks.
- **Accent Elements:** Small 4px radius for tags or "live" indicators.

This consistency in rounding ensures the UI feels approachable and modern, moving away from the sharp, dated boxes of legacy logistics software.

## Components

### Navigation & Headers
- **Sticky Navigation:** A white translucent bar with a subtle bottom border or shadow. Primary Navy logo on the left, utility links in the center, and a "Request Quote" button in Accent Red on the right.
- **High-Impact Hero:** Full-bleed background imagery (containers/ports) with a Navy overlay at 40% opacity. Text is white, using the `display-lg` typography.

### Buttons
- **Primary:** Navy Blue background, white text. Transitions to a slightly lighter Navy on hover.
- **Secondary:** Transparent with a 2px Navy border.
- **Action:** Bright Red background for urgent CTA (e.g., "Track Shipment").

### Cards & Data
- **Service Cards:** White background, 16px corner radius, Level 1 shadow. On hover, the card lifts (Level 2 shadow) and a small Red accent bar appears at the top or bottom.
- **Stat Banners:** Large Navy or Red blocks with white `display` typography for metrics (e.g., "99% On-Time").
- **Inputs:** Light Gray fill (#F5F7FA) with 8px corner radius. Focused state uses a 2px Navy border.

### Feedback Elements
- **Status Badges:** Pill-shaped with low-opacity background colors (e.g., light green for "Delivered", light red for "Delayed") and bold colored text.