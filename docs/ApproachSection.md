# ApproachSection Component Documentation

## Overview
The ApproachSection is a React component that showcases methodologies and approaches using an animated, responsive card layout. It utilizes GSAP for smooth animations and Tailwind CSS for styling.

## Features
- Scroll-triggered animations
- Interactive hover effects
- Responsive grid layout
- Hardware-accelerated animations
- Dark theme with gradient accents

## Dependencies
```json
{
  "react": "^18.x",
  "gsap": "^3.12.x",
  "lucide-react": "latest",
  "@/components/ui/badge": "local",
  "@/components/ui/card": "local"
}
```

## Component Structure

### Imports
```typescript
import { useLayoutEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Lightbulb, LineChart, Rocket, Users, Target, Brain, CheckCircle2 } from "lucide-react";
```

### Props
The component doesn't accept any props, as it's designed to be a self-contained section.

### State Management
- Uses `useRef` for DOM element references
- Manages animations through GSAP context

## Animations

### Header Animations
```typescript
gsap.from(".badge-animate", {
  opacity: 0,
  y: 20,
  duration: 0.6,
  scrollTrigger: {
    trigger: ".approach-header",
    start: "top 80%"
  }
});
```

### Card Animations
```typescript
gsap.from(card, {
  opacity: 0,
  y: 50,
  duration: 0.6,
  delay: index * 0.2,
  scrollTrigger: {
    trigger: card,
    start: "top 80%"
  }
});
```

### Hover Effects
```typescript
const hoverTl = gsap.timeline({ paused: true });
hoverTl
  .to(card, {
    y: -5,
    duration: 0.2,
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
  })
  .to(icons, {
    scale: 1.1,
    duration: 0.2
  }, 0);
```

## Styling

### Color Scheme
- Background: `bg-[#1a0033]`
- Text: `text-purple-200/80`
- Accents: `from-purple-400 to-purple-200`
- Cards: `bg-purple-900/10`

### Layout
- Container max width: 930px
- Grid: 1 column (mobile) / 2 columns (desktop)
- Responsive padding and margins
- Flexible card heights

### Typography
- Headers: 4xl/5xl with gradient
- Subheaders: xl/lg
- Body: text-sm/base
- Font: System font stack with custom body font

## Usage Example

```tsx
import { ApproachSection } from "@/components/ApproachSection";

function HomePage() {
  return (
    <main>
      <ApproachSection />
    </main>
  );
}
```

## Data Structure

### Methodology Object
```typescript
interface Methodology {
  name: string;
  description: string;
  benefits: string[];
}

interface Approach {
  title: string;
  icon: LucideIcon;
  methodologies: Methodology[];
}
```

## Performance Considerations

### Animation Optimization
- Uses `transform-gpu` for hardware acceleration
- Efficient animation timelines
- Proper cleanup of event listeners
- Scroll-based trigger optimization

### React Optimization
- Memoized card references
- Single animation context
- Efficient DOM updates
- Proper cleanup in useLayoutEffect

## Accessibility

### Current Features
- Semantic HTML structure
- Proper heading hierarchy
- Meaningful text content
- Clear visual hierarchy

### Recommended Improvements
- Add ARIA labels
- Enhance keyboard navigation
- Implement focus management
- Add animation preferences support

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires GSAP support
- Fallback for CSS Grid
- Progressive enhancement

## Contributing Guidelines
1. Maintain the existing animation patterns
2. Follow the established styling conventions
3. Ensure responsive design principles
4. Test across different devices
5. Document any new features

## Troubleshooting

### Common Issues
1. **Animations not triggering:**
   - Check ScrollTrigger configuration
   - Verify element references
   - Ensure GSAP is properly initialized

2. **Performance issues:**
   - Reduce animation complexity
   - Optimize image assets
   - Check for memory leaks

3. **Mobile responsiveness:**
   - Verify breakpoint settings
   - Test on various devices
   - Check grid layout

## License
MIT License - See LICENSE file for details
