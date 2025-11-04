# Calculator Hub

A comprehensive multi-calculator web platform similar to calculator.net with 33 calculators across financial, health, math, education, construction, business, and other categories.

## Project Overview

Calculator Hub is a free online calculator platform offering professional-grade calculators for:
- **Financial**: Mortgage, Loan, Interest, Retirement, Tip, Cap Rate, Interest Only Loan, SBA Loan, Time and a Half, Ohio Paycheck, Dave Ramsey Retirement
- **Health & Fitness**: BMI, Calorie, Body Fat, Ideal Weight, ASQ (Ages & Stages), Corrected Calcium, FFMI
- **Math**: Basic, Scientific, Percentage, Date, Differential Equation, Racine Carree (Square Root)
- **Education**: GPA, AP Lang Score
- **Construction/Business**: Board Feet, Freight Class
- **Other**: Age, Random Number Generator, Grow a Garden, Saturn Return, Random Country Generator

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
- 33 specialized calculators with instant results
- Responsive design for all screen sizes
- Dark mode support with theme toggle
- Search functionality to find calculators quickly
- Clean, professional UI following Material Design principles
- SEO-optimized pages for all calculators

### Calculator Categories

**Financial Calculators (11):**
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

**Health & Fitness (7):**
- BMI: Body Mass Index calculator
- Calorie: Daily calorie needs based on activity
- Body Fat: Navy method body fat percentage
- Ideal Weight: Multiple formula comparisons
- ASQ: Ages and Stages Questionnaire for child development
- Corrected Calcium: Calcium levels adjusted for albumin
- FFMI: Fat-Free Mass Index for muscle assessment

**Math Calculators (6):**
- Basic: Standard arithmetic calculator
- Scientific: Advanced functions (trig, log, etc.)
- Percentage: Various percentage calculations
- Date: Date differences and arithmetic
- Differential Equation: Solve first and second-order DEs
- Racine Carree: Square root calculator (French)

**Education (2):**
- GPA: Grade Point Average calculator
- AP Lang Score: AP English Language exam score calculator

**Construction/Business (2):**
- Board Feet: Lumber volume calculations
- Freight Class: Shipping freight class determination

**Other Tools (5):**
- Age: Precise age calculation
- Random Number Generator: Random number generation with statistics
- Grow a Garden: Garden planning and plant spacing
- Saturn Return: Astrological Saturn return calculator
- Random Country Generator: Generate random countries for games and learning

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

### November 2025
- **Added 17 new calculators** expanding from 16 to 33 total calculators
- New Financial calculators: Cap Rate, Interest Only Loan, SBA Loan, Time and a Half, Ohio Paycheck, Dave Ramsey Retirement
- New Health calculators: ASQ, Corrected Calcium, FFMI
- New Math calculators: Differential Equation, Racine Carree
- New Education calculator: AP Lang Score
- New Construction/Business calculators: Board Feet, Freight Class
- New Other calculators: Grow a Garden, Saturn Return, Random Country Generator
- All new calculators include SEO-optimized descriptions
- All routes configured and tested
- Home page categories updated to show all 33 calculators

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
