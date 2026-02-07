# Enterprise Management System Mockup

A high-fidelity React Single Page Application (SPA) mockup demonstrating a modern enterprise dashboard interface using Tailwind CSS.

## Development Story

This project was built using **Google Stitch** and **Google AI Studio**.

- **Drafting:** We used [Google Stitch](https://stitch.withgoogle.com/projects/10205196610493022573) to draft the initial UI concepts and layout.
- **Code Generation:** We used **Google AI Studio** to generate the production-ready React and Tailwind CSS code based on the drafts.

[**Visit the original Stitch Project**](https://stitch.withgoogle.com/projects/10205196610493022573)

## Features

- **Responsive Layout:** Adaptive design working on mobile and desktop.
- **Animated Sidebar:** Smooth gradient animation on the sidebar navigation.
- **Sticky Headers:** Persistent top navigation and breadcrumbs.
- **Interactive UI Components:**
  - Popover Search Bar
  - Notification Dropdown
  - Apps Portal Grid
  - User Profile Menu
- **Multiple Views:**
  - **Dashboard:** Stats overview with Recharts integration.
  - **Support Hub:** FAQ and ticket submission interface.
  - **User Profile:** Editable profile settings visualization.
  - **Documentation:** Article layout with sticky table of contents.
  - **Project Analytics:** Data table with filters.
  - **Settings:** Form layout for system configuration.

## Technologies

- **React 18:** Functional components and Hooks.
- **TypeScript:** Type-safe development.
- **Tailwind CSS:** Utility-first styling (CDN loaded).
- **React Router:** Hash-based routing for static deployment compatibility.
- **Recharts:** Data visualization.
- **Google Fonts:** Sarabun (Thai support) and Material Symbols.

## Project Structure

- `App.tsx`: Main layout, router configuration, and shared components (Sidebar, Header).
- `pages/`: Individual screen components.
- `components/`: Reusable UI elements (Charts).

## Setup

This project uses a standalone HTML file structure injected with React. No build step is required if running in a simple server environment, but standard React tooling (Vite/CRA) is recommended for further development.

1. Open `index.html` in a browser.
2. Navigate through the sidebar menu to explore different screens.