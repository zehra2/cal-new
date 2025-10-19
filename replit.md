# Calculator Hub

A comprehensive multi-calculator web platform similar to calculator.net with 16+ calculators across financial, health, math, and other categories.

## Project Overview

Calculator Hub is a free online calculator platform offering professional-grade calculators for:
- **Financial**: Mortgage, Loan, Interest, Retirement, Tip
- **Health & Fitness**: BMI, Calorie, Body Fat, Ideal Weight
- **Math**: Basic, Scientific, Percentage, Date
- **Other**: Age, GPA, Random Number Generator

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
      calculators/      # Individual calculator pages (16 total)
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
- 16 specialized calculators with instant results
- Responsive design for all screen sizes
- Dark mode support with theme toggle
- Search functionality to find calculators quickly
- Clean, professional UI following Material Design principles

### Calculator Categories

**Financial Calculators:**
- Mortgage: Monthly payments, amortization schedules
- Loan: Personal and auto loan calculations
- Interest: Simple and compound interest
- Retirement: Long-term savings projections
- Tip: Bill splitting and tip calculations

**Health & Fitness:**
- BMI: Body Mass Index calculator
- Calorie: Daily calorie needs based on activity
- Body Fat: Navy method body fat percentage
- Ideal Weight: Multiple formula comparisons

**Math Calculators:**
- Basic: Standard arithmetic calculator
- Scientific: Advanced functions (trig, log, etc.)
- Percentage: Various percentage calculations
- Date: Date differences and arithmetic

**Other Tools:**
- Age: Precise age calculation
- GPA: Grade Point Average calculator
- Random: Number generation with statistics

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
