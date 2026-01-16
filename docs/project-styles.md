# Project Styles: Overchat.ai Design Analysis

Этот документ содержит полный анализ дизайна и стилей сайта overchat.ai/image/ai-relight, который должен быть использован при создании виджета генерации логотипов.

---

## Color Palette (CSS Variables)

### Primary Colors
```css
--primary: #4d3afb;
--primary-hover: #3d2fd9;
--primary-light: rgba(77, 58, 251, 0.08);
```

### Text Colors
```css
--text-primary: #131416;
--text-secondary: #717784;
--text-tertiary: #939399;
--text-muted: rgba(24, 24, 24, 0.7);
```

### Background Colors
```css
--bg-white: #ffffff;
--bg-gray: #f8f8f8;
--bg-light: #f9f9f9;
--bg-input: rgba(113, 119, 132, 0.15);
```

### Border Colors
```css
--border-color: rgba(113, 119, 132, 0.12);
--border-light: rgba(255, 255, 255, 0.95);
```

### Other Colors
```css
--success: #34c759;
--error: #ec2406;
--warning: #ff6a00;
--black: #181818;
--white: white;
--gray: #f8f8f8;
```

---

## Typography

### Font Family
```css
font-family: 'Geist', -apple-system, 'system-ui', Arial, sans-serif;
```

**Font Sizes:**
```css
--font-size-xs: .875rem;   /* 14px */
--font-size-sm: 1rem;       /* 16px */
--font-size-md: 1.125rem;   /* 18px */
--font-size-lg: 1.25rem;    /* 20px */
--font-size-xl: 1.375rem;   /* 22px */
--font-size-2xl: 1.5rem;    /* 24px */
--font-size-3xl: 2rem;      /* 32px */
--font-size-4xl: 2.5rem;    /* 40px */
--font-size-5xl: 3rem;      /* 48px */
--font-size-6xl: 3.75rem;   /* 60px */
--font-size-7xl: 4rem;      /* 64px */
```

**Font Weights:**
```css
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
```

---

## Spacing System

```css
--spacing-xs: .5rem;   /* 8px */
--spacing-sm: .75rem;  /* 12px */
--spacing-md: 1rem;    /* 16px */
--spacing-lg: 1.25rem; /* 20px */
--spacing-xl: 1.5rem;  /* 24px */
--spacing-2xl: 2rem;  /* 32px */
--spacing-3xl: 2.5rem; /* 40px */
--spacing-4xl: 3rem;  /* 48px */
--spacing-5xl: 3.75rem;/* 60px */
--spacing-6xl: 6.25rem;/* 100px */
```

---

## Border Radius

```css
--radius-sm: 8px;
--radius-md: 10px;
--radius-lg: 14px;
--radius-xl: 16px;
--radius-full: 9999px;
```

---

## Component Styles

### Buttons

#### Primary Button (Generate)
```css
.primary-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 270px;
  height: 52px;
  padding: 0;
  margin: 0;
  background-color: #4d3afb;
  color: #ffffff;
  border: none;
  border-radius: 14px;
  font-family: 'Geist', sans-serif;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
  box-shadow: none;
  gap: 8px;
}

.primary-button:hover {
  background-color: #3d2fd9;
}
```

#### Secondary Button (Upload)
```css
.secondary-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 320px;
  height: 52px;
  padding: 0;
  margin: 0;
  background-color: #ffffff;
  color: #131416;
  border: 1px solid rgba(113, 119, 132, 0.12);
  border-radius: 14px;
  font-family: 'Geist', sans-serif;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
  box-shadow: none;
  gap: 10px;
}

.secondary-button:hover {
  background-color: #f9f9f9;
  border-color: rgba(113, 119, 132, 0.2);
}
```

#### Style Grid Button
```css
.style-button {
  display: block;
  width: 84.66px;
  height: 40px;
  padding: 0;
  margin: 0;
  background-color: #f9f9f9;
  color: #717784;
  border: 1px solid rgba(113, 119, 132, 0.12);
  border-radius: 10px;
  font-family: 'Geist', sans-serif;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: 0.15s;
  text-align: center;
}

.style-button.active {
  background-color: #4d3afb;
  color: #ffffff;
  border-color: #4d3afb;
}

.style-button:hover {
  background-color: rgba(77, 58, 251, 0.08);
}
```

### Input Fields

#### Textarea
```css
textarea {
  width: 100%;
  min-height: 120px;
  padding: 16px;
  background-color: #f9f9f9;
  border: 1px solid rgba(113, 119, 132, 0.12);
  border-radius: 14px;
  font-family: 'Geist', -apple-system, 'system-ui', sans-serif;
  font-size: 15px;
  color: #131416;
  resize: none;
  transition: 0.2s;
}

textarea:focus {
  outline: none;
  border-color: #4d3afb;
  background-color: #ffffff;
}

textarea::placeholder {
  color: rgba(113, 119, 132, 0.7);
}
```

#### Range Slider
```css
input[type="range"] {
  width: 100%;
  height: 6px;
  background-color: rgba(113, 119, 132, 0.15);
  border-radius: 3px;
  appearance: none;
  cursor: pointer;
}

input[type="range"]::-webkit-slider-thumb {
  width: 16px;
  height: 16px;
  background-color: #4d3afb;
  border-radius: 50%;
  cursor: pointer;
  -webkit-appearance: none;
}

input[type="range"]::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background-color: #4d3afb;
  border-radius: 50%;
  cursor: pointer;
  border: none;
}
```

#### Color Picker
```css
input[type="color"] {
  width: 32px;
  height: 32px;
  background-color: #efefef;
  border: 1px solid #000000;
  border-radius: 4px;
  cursor: pointer;
  padding: 2px;
}
```

### Cards & Containers

#### Widget Container
```css
.widget-container {
  display: block;
  max-width: 1011.65px;
  margin: 0 auto;
  padding: 0 0 4px;
}

.widget-section {
  margin: 32px 0;
}
```

#### Style Grid
```css
.style-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  width: 270px;
  padding: 0;
  margin: 0;
}

@media (max-width: 640px) {
  .style-grid {
    grid-template-columns: repeat(2, 1fr);
    width: 100%;
  }
}
```

### Headings

#### H1 (Hero Title)
```css
h1 {
  font-family: 'Geist', Arial, sans-serif;
  font-size: 64px;
  font-weight: 700;
  color: #181818;
  line-height: 1.1;
  margin: 0;
  text-align: center;
}

@media (max-width: 768px) {
  h1 {
    font-size: 40px;
  }
}
```

#### H2 (Section Title)
```css
h2 {
  font-family: 'Geist', Arial, sans-serif;
  font-size: 32px;
  font-weight: 600;
  color: #181818;
  line-height: 1.2;
  margin: 0 0 16px;
}
```

#### H3 (Subsection Title)
```css
h3 {
  font-family: 'Geist', Arial, sans-serif;
  font-size: 18px;
  font-weight: 600;
  color: #181818;
  line-height: 1.3;
  margin: 0 0 12px;
}
```

### Labels & Text

#### Section Label
```css
.section-label {
  font-family: 'Geist', -apple-system, 'system-ui', sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: #717784;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
  display: block;
}
```

#### Description Text
```css
.description-text {
  font-family: 'Geist', Arial, sans-serif;
  font-size: 20px;
  font-weight: 500;
  color: rgba(24, 24, 24, 0.7);
  line-height: 1.5;
  margin: 0;
}
```

### Gallery & Results

#### Result Card
```css
.result-card {
  background-color: #ffffff;
  border: 1px solid rgba(113, 119, 132, 0.12);
  border-radius: 14px;
  padding: 16px;
  margin: 0;
  transition: 0.2s;
}

.result-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}
```

#### Download Button (Small)
```css
.download-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 16px;
  background-color: #f9f9f9;
  color: #131416;
  border: 1px solid rgba(113, 119, 132, 0.12);
  border-radius: 10px;
  font-family: 'Geist', sans-serif;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: 0.15s;
}

.download-button:hover {
  background-color: rgba(77, 58, 251, 0.08);
  border-color: #4d3afb;
  color: #4d3afb;
}
```

---

## Layout Patterns

### Centered Container
```css
.container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 24px;
}

@media (max-width: 768px) {
  .container {
    padding: 0 16px;
  }
}
```

### Flex Center
```css
.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}
```

### Grid System
```css
.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
```

---

## Animations & Transitions

```css
/* Smooth transition for all interactive elements */
.smooth-transition {
  transition: all 0.2s ease-in-out;
}

/* Fade in animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 0.3s ease-out;
}

/* Pulse animation for loading */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.pulse {
  animation: pulse 1.5s ease-in-out infinite;
}
```

---

## Loading States

### Skeleton Loader
```css
.skeleton {
  background-color: #f9f9f9;
  background-image: linear-gradient(
    90deg,
    #f9f9f9 0px,
    #efefef 40px,
    #f9f9f9 80px
  );
  background-size: 600px;
  animation: skeleton-loading 1.5s infinite;
  border-radius: 14px;
}

@keyframes skeleton-loading {
  0% {
    background-position: -100px;
  }
  100% {
    background-position: 600px;
  }
}
```

### Spinner
```css
.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(77, 58, 251, 0.2);
  border-top-color: #4d3afb;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
```

---

## Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 640px) {
  /* Mobile-specific styles */
}

/* Tablet */
@media (min-width: 641px) and (max-width: 1024px) {
  /* Tablet-specific styles */
}

/* Desktop */
@media (min-width: 1025px) {
  /* Desktop-specific styles */
}
```

---

## Dark Mode Considerations

While the analyzed site uses light mode, here's a pattern for dark mode support:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-white: #181818;
    --text-primary: #ffffff;
    --text-secondary: #9da2ab;
    --bg-gray: #1a1a1a;
    --bg-light: #222222;
  }
}
```

---

## Accessibility

```css
/* Focus states for keyboard navigation */
button:focus,
input:focus,
textarea:focus {
  outline: 2px solid #4d3afb;
  outline-offset: 2px;
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  button {
    border: 2px solid currentColor;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Icon Sizes

```css
.icon-xs {
  width: 16px;
  height: 16px;
}

.icon-sm {
  width: 20px;
  height: 20px;
}

.icon-md {
  width: 24px;
  height: 24px;
}

.icon-lg {
  width: 32px;
  height: 32px;
}

.icon-xl {
  width: 40px;
  height: 40px;
}
```

---

## Notes for Logo Generator Widget Implementation

1. **Color Scheme**: Use `#4d3afb` as primary color for all active states, buttons, and highlights
2. **Buttons**: Follow the button patterns above for consistent styling
3. **Grid**: Use 3-column grid for style selection, adapting to 2 columns on mobile
4. **Spacing**: Use 8px gaps between style buttons, 16-24px between sections
5. **Typography**: Geist font family with specific weights for different text levels
6. **Borders**: Use `rgba(113, 119, 132, 0.12)` for subtle borders
7. **Radius**: 14px for main containers, 10px for smaller buttons/cards
8. **Transitions**: Use 0.15-0.2s for hover states
9. **Responsive**: Ensure everything works at 320px minimum width
10. **Loading**: Use skeleton loaders with the specified gradient animation

---

*Last Updated: 2025-01-15*
*Source: overchat.ai/image/ai-relight*