# Design Brief

**Purpose & Context**: Luxury 5-star hotel experience and booking platform. Users explore rooms, learn about amenities, read reviews, and book stays. Emotional state: serene, confident, welcomed, premium. Every touchpoint evokes comfort and elegance.

**Tone**: Editorial, refined, warm, timeless. Inspired by luxury hospitality branding, 5-star hotel identity, and editorial interiors photography.

**Visual Differentiation**: Warm cream/champagne base with deep charcoal text and sage-green accents creates inviting premium feel. Room cards with soft ambient shadows and image gallery leverage depth. Generous whitespace and serif typography hierarchy emphasize storytelling over sales pressure.

## Color Palette

| Token | Light Mode (OKLCH) | Dark Mode (OKLCH) | Usage |
| --- | --- | --- | --- |
| Primary | 0.62 0.11 58 | 0.70 0.15 42 | Warm bronze accent, CTAs, focus states |
| Secondary | 0.48 0.08 48 | 0.48 0.08 48 | Sage green secondary, calm actions |
| Accent | 0.70 0.15 42 | 0.75 0.18 48 | Warm champagne highlight, active states |
| Background | 0.97 0.01 65 (light) | 0.14 0.02 38 (dark) | Cream/ivory page surface |
| Foreground | 0.24 0.02 40 (light) | 0.94 0.01 60 (dark) | Deep charcoal text |
| Card | 0.96 0.015 62 | 0.18 0.02 40 | Room cards, elevated surfaces |
| Muted | 0.87 0.02 58 | 0.30 0.03 42 | Secondary UI, disabled states |

**Palette Philosophy**: Warm earth tones (champagne/bronze) communicate luxury hospitality. Soft cream base (light) and charcoal (dark) prevent fatigue. Sage accents add natural calm. High contrast on text ensures accessibility without sacrificing premium, welcoming feel.

## Typography

| Category | Font | Scale | Weight | Usage |
| --- | --- | --- | --- | --- |
| Display | Lora (serif) | 3xl, 2xl, xl | 600, 700 | Hotel name, room names, section headers |
| Body | Plus Jakarta Sans (sans) | base, sm | 400, 500 | Amenity descriptions, booking form, UI text |
| Mono | JetBrains Mono | xs, sm | 400 | Pricing, room codes, technical labels |

**Type Hierarchy**: Generous leading (1.8x) for body text. Room names in Lora 2xl/700. Amenity descriptions in Plus Jakarta Sans sm/400. Pricing in mono for clarity and trust.

## Elevation & Depth

| Zone | Treatment | Shadow |
| --- | --- | --- |
| Header | Subtle border-bottom, bg-card/30 | none |
| Room Card | bg-card, rounded-lg, border-subtle | shadow-welcome |
| Modal/Popover | Elevated, overlay, animate-in | shadow-elevated |
| Footer | Border-top, bg-muted/15 | none |

**Ambient Lighting**: Soft shadows (shadow-welcome) on cards simulate hotel gallery lighting. Elevated shadows (shadow-elevated) on booking modals create hierarchy.

## Structural Zones

| Zone | Background | Border | Content |
| --- | --- | --- | --- |
| Header/Nav | bg-card | border-b border-border/20 | Hotel logo, nav menu (Home, Rooms, Booking, Amenities, Contact), mobile hamburger |
| Hero Section | gradient-warm | none | Hotel image, tagline, Book Now CTA |
| Room Grid | bg-background | none | 3-col grid (md: 2-col, sm: 1-col), room cards with images |
| Room Detail | bg-card | border-subtle | Image gallery, amenities, booking form |
| Amenities Grid | bg-background | none | 3-col grid, amenity icons + descriptions |
| Footer | bg-muted/15 | border-t border-border/20 | Links, contact info, social, newsletter signup

## Component Patterns

- **Buttons**: Primary (bg-primary, text-primary-foreground, rounded-md), Secondary (border-border, text-foreground), Accent (bg-accent, text-accent-foreground)
- **Cards**: Rounded-lg, shadow-welcome, border-subtle, hover:shadow-elevated transition-smooth
- **Inputs**: bg-input, border-border/50, focus:ring-2 ring-accent, rounded-md
- **Room Card**: Image gallery, amenity icons, pricing, booking link, soft shadows
- **Booking Form**: Multi-step or single form, date picker, guest info, payment (Stripe)
- **Room Grid**: Responsive 3→2→1 col, gap-6, lazy-load images

## Motion & Animation

- **Page Transitions**: Fade-in 200ms on route change
- **Card Hover**: shadow-welcome → shadow-elevated, subtle y-offset -2px, transition-smooth
- **Button Interaction**: Scale 0.98 on press, color shift on hover
- **Scroll**: Stagger room cards with 100ms delay per item (nth-child)
- **Booking Flow**: Smooth modal transitions, button state feedback

## Constraints

- **No harsh or oversaturated colors**: All accents use warm bronze/champagne, never neon
- **Imagery**: High-quality hotel interior/exterior photography (warm lighting preferred)
- **Icons**: Stroke weight 1.5-2px, warm bronze coloring, minimal complexity
- **Spacing**: Multiples of 0.5rem (8px base) — generous whitespace
- **Accessibility**: AA+ contrast on all text; focus rings mandatory; keyboard nav throughout

## Signature Detail

**Room Gallery with Soft Transitions**: High-quality photography paired with smooth carousel animations, warm ambient shadows, and minimal captions. Separates luxury offering from generic hotel booking sites.

## Theme

Light mode default (cream + charcoal + warm bronze). Dark mode available for accessibility, maintains warm, welcoming palette.
