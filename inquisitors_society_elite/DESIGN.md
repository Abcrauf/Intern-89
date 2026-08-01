---
name: Inquisitors Society Elite
colors:
  surface: '#0f1321'
  surface-dim: '#0f1321'
  surface-bright: '#353849'
  surface-container-lowest: '#0a0d1c'
  surface-container-low: '#171b2a'
  surface-container: '#1b1f2e'
  surface-container-high: '#262939'
  surface-container-highest: '#303444'
  on-surface: '#dfe1f6'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#dfe1f6'
  inverse-on-surface: '#2c303f'
  outline: '#849495'
  outline-variant: '#3a494b'
  surface-tint: '#00dbe7'
  primary: '#e1fdff'
  on-primary: '#00363a'
  primary-container: '#00f2ff'
  on-primary-container: '#006a71'
  inverse-primary: '#00696f'
  secondary: '#d0bcff'
  on-secondary: '#3c0091'
  secondary-container: '#571bc1'
  on-secondary-container: '#c4abff'
  tertiary: '#fff6f0'
  on-tertiary: '#472a00'
  tertiary-container: '#ffd4a3'
  on-tertiary-container: '#875500'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#74f5ff'
  primary-fixed-dim: '#00dbe7'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d0bcff'
  on-secondary-fixed: '#23005c'
  on-secondary-fixed-variant: '#5516be'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#0f1321'
  on-background: '#dfe1f6'
  surface-variant: '#303444'
typography:
  display-xl:
    fontFamily: Geist
    fontSize: 80px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-mono:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 20px
---

## Brand & Style

The design system is engineered for an elite AI collective, evoking a sense of clandestine intelligence, frontier technology, and cinematic mystery. The target audience includes high-level researchers, AI architects, and institutional leaders who value exclusivity and cutting-edge aesthetics.

The visual direction is **Futuristic Glassmorphism** blended with **Cinematic Minimalism**. The interface should feel like a high-end command deck or a holographic terminal. Key stylistic pillars include:
- **Depth through Transparency:** Layers of frosted glass with varying blur levels to create a sense of three-dimensional space.
- **Atmospheric Lighting:** Strategic use of "aurora" glows and light leaks to break the dark void of the background.
- **Micro-Texture:** A subtle film grain or digital noise overlay (opacity 0.03) applied to all background surfaces to prevent flat digital gradients.
- **Data as Art:** Thin, high-precision lines and "neural network" patterns that function as structural decorative elements.

## Colors

The palette is anchored in **Deep Space Dark**, serving as an infinite canvas for high-energy accents.

- **Primary (Neon Blue):** Used for active states, primary actions, and critical data points. It represents the "pulse" of the AI.
- **Secondary (Electric Purple):** Reserved for secondary logic, depth transitions, and aurora-style background gradients.
- **Tertiary (Gold Accents):** Used sparingly for "Elite" status indicators, special achievements, or high-priority warnings to provide a regal contrast.
- **Gradients:** Implement linear gradients transitioning from Neon Blue to Electric Purple at 45-degree angles for high-impact headers and buttons.

## Typography

The typography strategy focuses on a "Technical Luxury" feel. 

- **Geist** handles the heavy lifting for headlines, offering a cold, precise, and modern character. For display sizes, use tight tracking to emphasize the geometric construction.
- **Inter** provides high legibility for body copy and long-form descriptions of AI models.
- **Space Mono** (suggested for labels) is used for metadata, terminal outputs, and status labels to reinforce the "organization" and "system" aesthetic.
- **Contrast:** Large headings should be white (`#FFFFFF`) or subtle gradients, while body text should stay at high-opacity silver-greys (`#CBD5E1`) to maintain visual comfort.

## Layout & Spacing

The layout follows a **Fluid Cinematic Grid**. It is designed to feel spacious and unhurried, utilizing wide margins to center the user's focus on key data.

- **Grid Model:** A 12-column grid for desktop with wide gutters (24px) to allow components room to "breathe" amidst background auroras.
- **Spacing Rhythm:** Based on an 8px base unit. Use larger increments (64px, 80px, 128px) for vertical section spacing to create an editorial feel.
- **Adaptive Strategy:** On mobile, collapse to a 4-column grid. Large display typography should scale aggressively to ensure the "impact" is preserved on smaller screens without causing horizontal scrolling.

## Elevation & Depth

This design system rejects traditional shadows in favor of **Luminous Depth**.

1.  **Backdrop Blurs:** Surfaces use `backdrop-filter: blur(20px)` and semi-transparent fills.
2.  **Inner Glows:** Instead of drop shadows, use thin 1px inner borders with low-opacity Neon Blue or White to simulate light catching the edge of a glass pane.
3.  **Tonal Stacking:**
    - Level 0: Pure Background (#050816).
    - Level 1: Floating Glass Panels (rgba(255,255,255, 0.03)).
    - Level 2: Active Modals/Popovers (rgba(255,255,255, 0.08) with high blur).
4.  **Z-Axis Motion:** Elements should subtly scale (1.02x) when hovered, moving "closer" to the user rather than just getting darker or lighter.

## Shapes

The shape language is **Technical and Disciplined**.

- **Soft Edges:** Use `rounded-lg` (0.5rem) as the standard for cards and inputs. This provides enough softness to feel modern without losing the precision of a high-tech tool.
- **Interactive Elements:** Buttons may use higher roundedness (up to pill-shaped) to distinguish them from structural containers.
- **Dividers:** Use ultra-thin (0.5px) lines with linear gradients that fade out at the ends to separate sections without creating hard visual breaks.

## Components

### Magnetic Buttons
Primary buttons use a "magnetic" interaction where the button follows the cursor slightly when within a 20px radius. They feature a Neon Blue background with a white Geist-Medium label.

### Glass Cards
Cards are the primary container. They must feature a subtle noise texture, a 1px border (`rgba(255,255,255,0.1)`), and a high backdrop-blur. On hover, the border color shifts to the primary Neon Blue.

### Neural Network Lines
A background component consisting of SVG paths that connect various points on the screen. These lines should have a `stroke-dasharray` animation to simulate data flow.

### Custom Cursor
The default cursor is replaced by a high-precision ring. When hovering interactive elements, the ring expands and the primary color pulses.

### Input Fields
Inputs are "ghost-style" with only a bottom border. On focus, a subtle blue glow emanates from the bottom border and the label moves upward using the Label-Mono style.

### Status Chips
Small, capsule-shaped indicators. "Active" chips should have a small pulsing dot next to the text to indicate real-time AI processing.