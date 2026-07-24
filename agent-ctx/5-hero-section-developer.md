# Task 5 — Hero Section Developer

## Work Record

### Date: 2025-07-09

### What was done:
- Created `/home/z/my-project/src/components/sections/HeroSection.tsx` — a full-featured premium hero section component
- Updated `/home/z/my-project/src/app/page.tsx` to render the HeroSection

### Component Details: HeroSection.tsx

**Structure:**
- `'use client'` component with Framer Motion animations
- Full-viewport (`min-h-screen`) layout with background image and gradient overlay
- Split layout: 3/5 text + 2/5 visual on desktop (lg:grid-cols-5), stacked on mobile
- Glassmorphism stats bar at bottom
- 8 floating animated particles

**Key Features:**
1. **Background**: Full-bleed hero image (`/hero-solar.png`) with dark gradient overlay (rgba(15,23,42) from 85% to 40%) and bottom fade
2. **Badge**: Pill badge with Sun icon and amber styling (`#1 Solar Energy Partner in Lahore`)
3. **Heading**: Large heading with Space Grotesk font (34px mobile → 64px desktop), "Smart Solar Energy" rendered with `solar-gradient-text` class for amber gradient effect
4. **Subheading**: 18px gray text from HERO data
5. **CTA Buttons**: 
   - Primary: "Get Free Consultation" — amber bg, dark text, rounded-xl, ArrowRight icon
   - Secondary: "Call Now" — outline with glass effect, Phone icon
   - Both buttons stack on mobile, side-by-side on desktop
6. **Stats Row**: 4 stats in glassmorphism card (2x2 grid mobile, 4-col desktop), animated counters using `useAnimatedCounter` hook
7. **Right Visual**: Glassmorphism card with Zap icon, "Clean Energy Starts Here" text, savings callout, and green status indicator
8. **Floating Particles**: 8 absolutely-positioned divs with Framer Motion float animation, respecting `prefers-reduced-motion`

**Animations (Framer Motion):**
- Badge: fade-in from top (delay 0.2s)
- Heading: fade-up (delay 0.4s)
- Subheading: fade-up (delay 0.6s)
- Buttons: staggered fade-up (delay 0.8s, stagger 0.15s)
- Stats: fade-up (delay 1.0s)
- Counter animation: 2s duration, staggered start per stat
- Image: scale 1.1→1.0 with opacity (delay 0.3s)
- Particles: continuous float animation

**Accessibility:**
- `aria-label` on section
- `aria-hidden` on decorative elements (particles, icons)
- `prefers-reduced-motion` respected — disables particles and uses static values for counters
- Semantic structure with proper heading hierarchy
- Color contrast: white text on dark overlay

**Data Import:**
```typescript
import { HERO } from '@/lib/data';
```

**Responsive Behavior:**
- Mobile: full viewport, centered text, 34px heading, stacked buttons, 2x2 stats grid, no right visual
- Tablet: 5xl heading, side-by-side buttons
- Desktop: 64px heading, split layout with visual card, 4-col stats

### Lint Status:
- HeroSection.tsx and page.tsx pass ESLint with no errors
- Pre-existing lint error in AnnouncementBar.tsx (not part of this task)

### Files Created/Modified:
- **Created**: `/home/z/my-project/src/components/sections/HeroSection.tsx`
- **Modified**: `/home/z/my-project/src/app/page.tsx`
