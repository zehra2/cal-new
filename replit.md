# Calculator Hub

A comprehensive multi-calculator web platform similar to calculator.net with 44 calculators across financial, health, math, education, construction, business, and other categories.

## Project Overview

Calculator Hub is a free online calculator platform offering professional-grade calculators for:
- **Financial**: Mortgage, Loan, Interest, Retirement, Tip, Cap Rate, Interest Only Loan, SBA Loan, Time and a Half, Ohio Paycheck, Dave Ramsey Retirement, CD Interest, Dave Ramsey Investment
- **Health & Fitness**: BMI, Calorie, Body Fat, Ideal Weight, ASQ (Ages & Stages), Corrected Calcium, FFMI
- **Math**: Basic, Scientific, Percentage, Date, Differential Equation, Racine Carree (Square Root), Terminus
- **Education**: GPA, AP Lang Score
- **Construction**: Board Feet, Cubic Yard, Stair, Voltage Drop, Asphalt, Home Addition Cost
- **Business**: Freight Class, Freelance Rate, Markup
- **Other**: Age, Random Number Generator, Grow a Garden, Saturn Return, Random Country Generator, Palworld Breeding

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, Node.js
- **State Management**: TanStack Query
- **Routing**: Wouter
- **Build Tool**: Vite
- **Storage**: In-memory (MemStorage)

## Project Structure

```
client/
  src/
    components/          # Reusable UI components
      ui/               # Shadcn components
      header.tsx        # Main navigation header
      theme-provider.tsx # Dark mode context
      theme-toggle.tsx  # Theme switcher
      calculator-card.tsx # Calculator listing card
      calculator-layout.tsx # Shared calculator page layout
    pages/
      home.tsx          # Homepage with all calculators
      calculators/      # Individual calculator pages (33 total)
    lib/
      calculators.tsx   # Calculator metadata and utilities
      queryClient.ts    # TanStack Query configuration
    App.tsx            # Main app with routing
    index.css          # Global styles and theme variables

server/
  storage.ts           # In-memory data storage
  routes.ts            # API endpoints
  
shared/
  schema.ts            # TypeScript types and Zod schemas

design_guidelines.md   # Design system documentation
```

## Features

### Core Functionality
- 44 specialized calculators with instant results
- Responsive design for all screen sizes
- Dark mode support with theme toggle
- Navigation menu with category dropdowns for easy access
- Search functionality to find calculators quickly
- Two-column hero section with embedded simple calculator
- Clean, professional UI following Material Design principles
- SEO-optimized pages with unique titles and meta descriptions for all calculators

### Calculator Categories

**Financial Calculators (13):**
- Mortgage: Monthly payments, amortization schedules
- Loan: Personal and auto loan calculations
- Interest: Simple and compound interest
- Retirement: Long-term savings projections
- Tip: Bill splitting and tip calculations
- Cap Rate: Real estate investment ROI
- Interest Only Loan: Interest-only payment calculations
- SBA Loan: Small Business Administration loan calculator
- Time and a Half: Overtime pay calculator
- Ohio Paycheck: Ohio state paycheck withholding
- Dave Ramsey Retirement: Retirement planning with Dave Ramsey's method
- CD Interest: Certificate of deposit interest earnings
- Dave Ramsey Investment: Investment growth using compound interest principles

**Health & Fitness (7):**
- BMI: Body Mass Index calculator
- Calorie: Daily calorie needs based on activity
- Body Fat: Navy method body fat percentage
- Ideal Weight: Multiple formula comparisons
- ASQ: Ages and Stages Questionnaire for child development
- Corrected Calcium: Calcium levels adjusted for albumin
- FFMI: Fat-Free Mass Index for muscle assessment

**Math Calculators (7):**
- Basic: Standard arithmetic calculator
- Scientific: Advanced functions (trig, log, etc.)
- Percentage: Various percentage calculations
- Date: Date differences and arithmetic
- Differential Equation: Solve first and second-order DEs
- Racine Carree: Square root calculator (French)
- Terminus: Calculate terminus points and endpoints

**Education (2):**
- GPA: Grade Point Average calculator
- AP Lang Score: AP English Language exam score calculator

**Construction (6):**
- Board Feet: Lumber volume calculations
- Cubic Yard: Volume calculations for concrete, soil, and mulch
- Stair: Stair dimensions, rise, run, and stringer length
- Voltage Drop: Electrical circuit voltage drop calculations
- Asphalt: Asphalt quantities for paving projects
- Home Addition Cost: Cost estimates for home additions and renovations

**Business (3):**
- Freight Class: Shipping freight class determination
- Freelance Rate: Hourly and project rate calculations for freelancers
- Markup: Markup percentage and profit margin calculations

**Other Tools (6):**
- Age: Precise age calculation
- Random Number Generator: Random number generation with statistics
- Grow a Garden: Garden planning and plant spacing
- Saturn Return: Astrological Saturn return calculator
- Random Country Generator: Generate random countries for games and learning
- Palworld Breeding: Optimal breeding combinations for Palworld creatures

## API Endpoints

- `GET /api/calculators` - List all calculators
- `GET /api/calculators/:id` - Get calculator by ID
- `GET /api/history` - Get calculation history
- `POST /api/history` - Save calculation to history
- `DELETE /api/history` - Clear calculation history

## Design System

The app follows a professional, utility-focused design:
- **Primary Color**: Blue (HSL 217 91% 60%)
- **Typography**: Inter (body), Roboto Mono (numbers)
- **Layout**: Card-based with consistent spacing
- **Components**: Shadcn UI for accessibility
- **Interactions**: Subtle hover/active states

## Running the Project

The workflow runs `npm run dev` which starts both:
- Express backend on the configured port
- Vite frontend development server

## Recent Changes

### November 2025 - Major Update (44 Calculators)
- **Added 11 new calculators** expanding from 33 to 44 total calculators
- **New homepage design** with two-column hero section featuring embedded simple calculator widget
- **Navigation menu** added with category dropdowns for all calculator types
- **SEO component** created with automatic title and meta description management
- New Financial calculators: CD Interest, Dave Ramsey Investment
- New Math calculator: Terminus
- New Construction calculators: Cubic Yard, Stair, Voltage Drop, Asphalt, Home Addition Cost
- New Business calculators: Freelance Rate, Markup
- New Other calculator: Palworld Breeding
- All calculators include unique SEO titles and meta descriptions
- All new calculators fully functional with proper data-testid attributes
- Navigation supports all 7 calculator categories

### November 2025 - Initial Expansion
- **Added 17 new calculators** expanding from 16 to 33 total calculators
- New Financial calculators: Cap Rate, Interest Only Loan, SBA Loan, Time and a Half, Ohio Paycheck, Dave Ramsey Retirement
- New Health calculators: ASQ, Corrected Calcium, FFMI
- New Math calculators: Differential Equation, Racine Carree
- New Education calculator: AP Lang Score
- New Construction/Business calculators: Board Feet, Freight Class
- New Other calculators: Grow a Garden, Saturn Return, Random Country Generator
- All new calculators include SEO-optimized descriptions
- All routes configured and tested

### Initial Release
- Initial implementation with 16 calculators
- Full dark mode support
- Responsive design for all screen sizes
- Calculator metadata and history APIs
- Search and filtering functionality

## User Preferences

- Modern, clean design aesthetic
- Professional calculator platform
- Mobile-friendly interface
- Fast, instant calculations
