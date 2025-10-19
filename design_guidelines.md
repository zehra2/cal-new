# Design Guidelines: Multi-Calculator Web Platform

## Design Approach: Design System (Material Design-Inspired)

**Rationale:** As a utility-focused productivity tool with information-dense content, this application prioritizes clarity, efficiency, and usability over visual storytelling. The design follows Material Design principles for consistent, accessible form interactions and data displays.

## Core Design Principles
1. **Clarity First:** Every calculator interface must be immediately understandable
2. **Consistent Interactions:** Predictable form behavior across all calculator types
3. **Professional Trust:** Clean, reliable appearance that inspires confidence in calculations
4. **Efficient Navigation:** Quick access to frequently used calculators

---

## Color Palette

**Light Mode:**
- Primary: 217 91% 60% (Professional Blue - buttons, links, active states)
- Background: 0 0% 100% (Pure White)
- Surface: 240 20% 99% (Off-white for cards)
- Border: 240 6% 90% (Subtle borders)
- Text Primary: 222 47% 11% (Dark gray for body text)
- Text Secondary: 215 16% 47% (Medium gray for labels)

**Dark Mode:**
- Primary: 217 91% 65% (Lighter blue for contrast)
- Background: 222 47% 11% (Deep charcoal)
- Surface: 217 33% 17% (Elevated dark surface)
- Border: 217 20% 25% (Subtle dark borders)
- Text Primary: 210 40% 98% (Off-white)
- Text Secondary: 215 20% 65% (Light gray)

**Accent Colors (Use Sparingly):**
- Success: 142 71% 45% (Green for positive results)
- Warning: 38 92% 50% (Amber for alerts)
- Error: 0 72% 51% (Red for validation errors)

---

## Typography

**Font Families:**
- Primary: Inter (via Google Fonts) - Clean, professional, excellent readability
- Monospace: 'Roboto Mono' - For displaying calculation results and numbers

**Type Scale:**
- Hero Heading (H1): text-4xl md:text-5xl font-bold (Calculator category pages)
- Page Title (H2): text-3xl md:text-4xl font-bold (Individual calculator titles)
- Section Heading (H3): text-xl md:text-2xl font-semibold
- Subsection (H4): text-lg font-semibold
- Body Text: text-base (16px base)
- Small Text: text-sm (Labels, hints, secondary info)
- Result Display: text-2xl md:text-3xl font-bold font-mono

---

## Layout System

**Spacing Units:** Use Tailwind spacing primitives of **2, 4, 6, 8, 12, 16, 20** for consistency
- Component padding: p-4 or p-6
- Section spacing: space-y-8 or space-y-12
- Card padding: p-6 md:p-8
- Form field spacing: space-y-4

**Container Strategy:**
- Homepage: max-w-7xl (Wide for category grid)
- Calculator Pages: max-w-4xl (Focused experience)
- Content sections: max-w-6xl
- Results panels: Full width within container

**Grid System:**
- Category cards (Homepage): grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Calculator list: grid-cols-1 md:grid-cols-2 gap-4
- Form layouts: Single column for simplicity, two-column for related inputs (e.g., length/width)

---

## Component Library

### Navigation
- **Header:** Sticky top navigation with logo, search bar, and category dropdown
- **Mobile:** Hamburger menu with slide-out drawer
- **Breadcrumbs:** Show path (Home > Financial > Mortgage Calculator)

### Homepage Components
- **Hero Section (Compact):** 40vh height with centered search bar, gradient background (primary color, 15% opacity overlay)
- **Category Cards:** Elevated cards with icon, title, calculator count, and description
- **Popular Calculators:** Horizontal scrolling cards or grid of most-used tools
- **Quick Access Bar:** Sticky floating action buttons for top 5 calculators

### Calculator Page Layout
- **Left Sidebar (Desktop):** Calculator list within current category, sticky position
- **Main Content Area:** 
  - Calculator title and brief description
  - Input form with clear labels and helper text
  - "Calculate" button (prominent, primary color)
  - Results panel (elevated card with light background)
  - Explanation section (collapsible, educational content)
  - Calculation history (compact list, expandable)

### Form Elements
- **Input Fields:** Rounded corners (rounded-lg), clear borders, generous padding (p-3)
- **Labels:** Positioned above inputs, font-semibold, text-sm, with optional helper text below
- **Dropdowns/Selects:** Consistent styling with inputs
- **Radio/Checkboxes:** Grouped with clear visual hierarchy
- **Sliders:** Use for range inputs (e.g., loan term) with value display
- **Buttons:** Primary (filled), Secondary (outline), Text-only for tertiary actions

### Results Display
- **Result Card:** Large, elevated surface with subtle shadow
- **Primary Result:** Bold, large text (text-3xl), monospace font
- **Breakdown Table:** Clean rows with zebra striping (alternate row background)
- **Visual Charts:** Use chart library for mortgage amortization, loan schedules (simple bar/line charts)
- **Export Options:** Buttons for PDF/Print (secondary style)

### Cards & Containers
- **Calculator Cards:** Rounded-xl, shadow-sm, p-6, hover:shadow-md transition
- **Results Panel:** Rounded-lg, border, bg-surface, p-6
- **Info Boxes:** Light blue background (primary 10% opacity) for tips and explanations

---

## Interactions & States

**Hover States:**
- Cards: Subtle shadow increase + slight scale (scale-105)
- Buttons: Brightness adjustment, no color change
- Links: Underline appears

**Active States:**
- Inputs: Border color changes to primary, outline ring
- Buttons: Slight scale down (scale-95), brightness shift

**Loading States:**
- Calculation in progress: Spinner on button, disable form
- Results: Skeleton loader in results panel

**Validation:**
- Error state: Red border on input, error message below in red text
- Success state: Green checkmark icon when valid

---

## Special Features

**Dark Mode Toggle:** 
- Switch in header (sun/moon icon)
- Smooth transition between modes (transition-colors duration-200)

**Calculation History:**
- Collapsible section below results
- List view with timestamp, inputs summary, result
- Clear history button

**Search Functionality:**
- Prominent search bar on homepage
- Instant filtering of calculator list
- Highlight matching text

---

## Images

**Hero Section (Homepage):**
- Abstract geometric patterns or clean illustrations representing math/finance
- Gradient overlay for text contrast (primary color at 60% opacity)
- Size: Full-width, 40vh height
- Style: Modern, minimal, professional

**Category Icons:**
- Use Heroicons for category identification
- Calculator icon, Heart (health), Banknote (finance), Academic cap (education)
- Size: w-8 h-8 within category cards

**No Product Photography Required** - This is a utility application focused on functionality

---

## Accessibility & Dark Mode

- Maintain WCAG AA contrast ratios in both modes
- Form inputs must have clear focus indicators (ring-2 ring-primary)
- All interactive elements have minimum 44px touch target
- Dark mode uses elevated surfaces (not pure black) for reduced eye strain
- Consistent form input styling in dark mode with proper contrast

---

## Responsive Behavior

**Mobile (< 768px):**
- Single column layouts
- Sticky header with hamburger menu
- Enlarged touch targets (min-h-12 for buttons)
- Full-width forms and results

**Tablet (768px - 1024px):**
- Two-column category grid
- Sidebar becomes collapsible drawer
- Maintain comfortable reading width

**Desktop (> 1024px):**
- Three-column category grid
- Persistent sidebar navigation
- Optimal form width (not full container)

This design creates a professional, trustworthy calculator platform that prioritizes usability and clarity while maintaining visual appeal through thoughtful use of color, spacing, and typography.