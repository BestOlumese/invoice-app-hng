# Invoice Management System

A professional, fully responsive Invoice Management System built with React, Tailwind CSS, and React Router. This application follows the HNG project requirements for functionality, design, and accessibility.

## 🚀 Live Demo
[Check out the Live Application here!](https://best-invoice-hng-app.vercel.app/)

## 🛠️ Tech Stack
- **Framework**: React 19
- **Routing**: React Router 7
- **Styling**: Tailwind CSS 4 (using CSS variables for theme tokens)
- **State Management**: **Zustand** (with `persist` middleware)
- **Icons**: React Icons (Fi icons)

## ✨ Key Features
- **Full CRUD Operations**: Create new invoices, view details, update existing ones, and delete with confirmation.
- **Persistent Storage**: All invoices and theme settings are saved to **Local Storage**, ensuring data remains available across browser sessions.
- **Automatic Business Logic**:
  - Unique ID generation (e.g., `#AA0000`).
  - Automatic due date calculation based on payment terms (1, 7, 14, or 30 days).
  - Real-time total calculation for item lists.
- **Form Management**: Robust validation with visual error feedback and optimistic UI updates.
- **Theme Support**: Seamless Dark/Light mode toggle.
- **Advanced UI**: Premium glassmorphism effects, smooth transitions, and design-accurate spacing.

## ♿ Accessibility Notes
A high priority was placed on making this application accessible:
- **Semantic HTML**: Used appropriate landmarks like `<aside>`, `<header>`, `<main>`, and `<section>`.
- **Form Labels**: All inputs are explicitly linked to `<label>` elements via unique IDs.
- **Keyboard Navigation**:
  - All modals and drawers support the **Escape** key to close.
  - **Focus Trap**: The Delete Confirmation modal traps focus on the primary action to prevent accidental interactions.
  - **Click Targets**: Enhanced labels and status badges for easier interaction.
- **Color Contrast**: Adjusted status badge text colors (WCAG AA compliant) to ensure readability against light backgrounds.

## 🏗️ Architecture & Trade-offs
- **State Management**: Chose Zustand over Redux for its lightweight footprint and seamless persistence middleware, which fits the modern React 19 stack perfectly.
- **Component Structure**: Highly modular design with reusable UI components (Buttons, FormFields, StatusFilters).
- **Responsive Strategy**: Implemented "Mobile-First" design using Tailwind's breakpoint system, with specific treatments for Tablet and Desktop headers.
- **Validation Strategy**: Client-side validation prevents invalid submissions, including protection against negative quantities or prices in the item list.

## 📦 Setup & Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

---
*Created as part of the HNG internship frontend assessment.*
