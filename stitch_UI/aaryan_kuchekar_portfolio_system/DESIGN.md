---
name: Aaryan Kuchekar Portfolio System
colors:
  surface: '#131314'
  surface-dim: '#131314'
  surface-bright: '#3a393a'
  surface-container-lowest: '#0e0e0f'
  surface-container-low: '#1c1b1c'
  surface-container: '#201f20'
  surface-container-high: '#2a2a2b'
  surface-container-highest: '#353436'
  on-surface: '#e5e2e3'
  on-surface-variant: '#c8c4d6'
  inverse-surface: '#e5e2e3'
  inverse-on-surface: '#313031'
  outline: '#928fa0'
  outline-variant: '#474554'
  surface-tint: '#c6c0ff'
  primary: '#c6c0ff'
  on-primary: '#2700a1'
  primary-container: '#8b80ff'
  on-primary-container: '#21008e'
  inverse-primary: '#5748d0'
  secondary: '#c6c0fd'
  on-secondary: '#2e2a5d'
  secondary-container: '#454075'
  on-secondary-container: '#b4aeeb'
  tertiary: '#ffb86a'
  on-tertiary: '#492900'
  tertiary-container: '#cc7f17'
  on-tertiary-container: '#3f2300'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e4dfff'
  primary-fixed-dim: '#c6c0ff'
  on-primary-fixed: '#150066'
  on-primary-fixed-variant: '#3f2bb8'
  secondary-fixed: '#e4dfff'
  secondary-fixed-dim: '#c6c0fd'
  on-secondary-fixed: '#191347'
  on-secondary-fixed-variant: '#454075'
  tertiary-fixed: '#ffdcbc'
  tertiary-fixed-dim: '#ffb86a'
  on-tertiary-fixed: '#2c1700'
  on-tertiary-fixed-variant: '#683d00'
  background: '#131314'
  on-background: '#e5e2e3'
  surface-variant: '#353436'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.03em
  headline-sm:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: -0.02em
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.01em
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  mono-label:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.03em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-xl: 80px
  stack-md: 32px
  stack-sm: 12px
---

## Brand & Style

This design system is built for a high-performance builder workspace aesthetic, tailored for a developer and designer portfolio. The personality is precise, technical, and premium, evoking the feeling of a sophisticated IDE or a high-end creative tool.

The visual style leverages **Minimalism** and **Glassmorphism**. It relies on deep blacks, crisp hairline borders, and extreme negative space to allow projects and code to stand out. The interface should feel like a "Command Center"—functional, quiet, and exceptionally fast. Interactive elements utilize subtle backdrop blurs and micro-interactions to reinforce the high-end, tactile nature of the software.

## Colors

The palette is strictly nocturnal, utilizing a layered grayscale approach to create depth without relying on heavy shadows. 

- **Canvas**: The foundational void. Everything emerges from here.
- **Surfaces**: Used for grouping content. The progression from `#111113` to `#1F1F23` indicates increasing proximity to the user.
- **Accent**: A vibrant violet (`#7C6FF7`) reserved exclusively for primary actions, focus states, and key highlights.
- **Borders**: Hairline strokes define the structure. Avoid solid grays; use the alpha-channel white to allow underlying surface colors to bleed through subtly.

## Typography

The typography strategy focuses on clarity and technicality. **Geist** provides a clean, geometric sans-serif feel for the primary interface, while **JetBrains Mono** is used for metadata, tags, and technical labels to reinforce the "builder" aesthetic.

- **Headings**: Use tight letter-spacing (`-0.03em` to `-0.04em`) and semi-bold weights to create a "locked-in" editorial feel.
- **Mono Labels**: Always set in JetBrains Mono at 12px. These should be used for timestamps, version numbers, and category tags.
- **Body**: Keep line heights generous (1.6) to ensure readability against the dark background.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy for desktop to maintain the "app-like" feel, centering content within a 1200px max-width container. 

- **Grid**: Use a 12-column grid for work galleries and a single-column centered layout for writing/blog content.
- **Negative Space**: Utilize `stack-xl` (80px) between major sections to emphasize the premium nature of the work.
- **Responsive**: On mobile, margins shrink to 16px. Elements that are side-by-side on desktop (like project metadata vs. project imagery) should stack vertically with `stack-md` spacing.

## Elevation & Depth

Depth is achieved through **Tonal Layering** and **Backdrop Blurs** rather than traditional shadows.

- **Level 0 (Canvas)**: Background `#0A0A0B`.
- **Level 1 (Cards)**: Background `#111113` with a 1px `border_hairline`.
- **Level 2 (Panels/Dock)**: Background `#18181B` with a 12px backdrop-blur (`saturate(180%) blur(12px)`).
- **Level 3 (Overlays/Command Palette)**: Background `#1F1F23`. Use a very subtle, large-radius ambient shadow (`0 20px 40px rgba(0,0,0,0.4)`) to separate the palette from the rest of the UI.

All elevated surfaces must feature the hairline border to maintain crispness.

## Shapes

The shape language is structured and modern.

- **Standard Elements**: 0.5rem (8px) for buttons and inputs.
- **Cards**: 1rem (16px) for project and section cards.
- **The Floating Dock**: 9999px (Pill-shaped) to distinguish it as a persistent navigation utility.
- **Command Palette**: 0.75rem (12px) for a balanced, slightly softer feel during focused interactions.

## Components

- **Floating Dock**: Centered at the top. Use a pill shape, backdrop blur, and hairline border. Icons should be `text_medium` and transition to `text_high` on hover.
- **Command Palette**: A centered modal overlay. Search input should have no border, only a `mono-label` prefix. Results use a highlight state of `#7C6FF7` with 10% opacity.
- **Buttons**:
    - *Primary*: Background `#7C6FF7`, text `#FFFFFF`. 
    - *Secondary*: Background `rgba(255,255,255,0.03)`, hairline border, text `#EDEDED`.
- **Project Cards**: Subtle scale-up (1.02x) on hover. The hairline border should change from `rgba(255,255,255,0.07)` to `rgba(255,255,255,0.15)` on hover.
- **Chips/Tags**: Small, `mono-label` typography, background `#18181B`, hairline border.
- **Input Fields**: Background `#111113`, hairline border. On focus, the border color changes to `#7C6FF7`.