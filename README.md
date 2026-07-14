# Toko Roti Hilman

A high-performance, modern web storefront built to capture attention and drive conversions.

## Overview

Toko Roti Hilman is a premium, single-page application (SPA) designed for a boutique bakery. Engineered for speed and visual excellence, it leverages React 19, Vite, and Framer Motion to deliver fluid micro-animations, a responsive layout, and an optimized user experience. The architecture follows a strict component-driven pattern, utilizing CSS Modules for predictable, scoped styling.

## Key Features

*   **Fluid Animations:** Scroll-driven parallax effects and entrance animations powered by Framer Motion.
*   **Component-Driven Architecture:** Highly modular structure with co-located styles (`.module.css`).
*   **Responsive Design:** Fully fluid layouts tailored for mobile, tablet, and desktop viewports.
*   **Zero CSS Collisions:** Vanilla CSS Modules ensure strict style scoping without heavy abstraction layers.
*   **Fast Development Server:** Vite ensures near-instant HMR (Hot Module Replacement) and optimized production builds.

## Tech Stack

*   **Core:** React 19, TypeScript
*   **Build Tool:** Vite
*   **Styling:** CSS Modules
*   **Animations:** Framer Motion
*   **Icons:** Lucide React
*   **Linting:** Oxlint (for ultra-fast static analysis)

## Prerequisites

*   Node.js (v18 or higher recommended)
*   npm (v9 or higher)

## Quick Start

1.  **Clone the repository**
    ```bash
    git clone https://github.com/kaz-hero123/Toko-Roti-hilman.git
    cd Toko-Roti-hilman
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

4.  **Build for production**
    ```bash
    npm run build
    ```

## Project Structure

The source code is organized to enforce modularity and maintainability:

```text
src/
├── components/          # Reusable UI components
│   ├── Hero/            # Landing section
│   ├── Bestsellers/     # Product highlights
│   ├── Testimonials/    # Social proof
│   └── ...              # Other modular sections
├── App.tsx              # Application composition layer
├── main.tsx             # Application entry point
└── index.css            # Global CSS variables and resets
```
