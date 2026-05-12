# YieldX: Smart Crop Yield & Farmer Decision Support

Welcome to YieldX! This document provides a comprehensive overview of the project for new teammates.

## 1. Project Overview

YieldX is a modern, AI-powered web application designed to assist farmers in making smarter, data-driven decisions. It provides predictive insights on crop yields, profitability, and sustainability by analyzing agricultural data. The application features an intuitive dashboard, an easy-to-use data input form, and multilingual support to cater to a diverse user base.

The core goal is to merge modern technology with agriculture to enhance productivity and promote sustainable farming practices.

## 2. Tech Stack

The project is built on a modern, robust, and scalable technology stack:

- **Framework:** **Next.js 15** (using the App Router)
- **Language:** **TypeScript**
- **Styling:** **Tailwind CSS** with **Shadcn/UI** for a component-based, utility-first styling approach. The theme is highly customizable through CSS variables in `src/app/globals.css`.
- **Generative AI:** **Genkit** (with Google's Gemini models) for AI-powered features, such as the text-to-speech functionality for recommendations.
- **Data Visualization:** **Recharts** for creating interactive and responsive charts on the dashboard.
- **Forms:** **React Hook Form** for performance and **Zod** for schema-based validation.
- **Internationalization (i18n):** A lightweight, JSON-based system supports multiple languages (English, Hindi, Punjabi). Locale files are in `src/lib/locales`.
- **APIs:** Leverages browser APIs like the **Geolocation API** for auto-fetching user location.

## 3. Key Features

- **Interactive Landing Page:** A visually striking hero section that communicates the app's purpose, along with sections detailing key features and how the platform works.
- **AI-Powered Dashboard:** A central hub displaying:
    - Key Performance Indicators (KPIs) like Predicted Yield and Profitability.
    - Interactive charts visualizing data such as "Yield vs. Fertilizer" and "Rainfall vs. Yield".
    - AI-generated recommendations with an accessibility-focused **text-to-speech** feature.
- **Data Input Form:** A user-friendly form for farmers to input crop, environmental, and location data. Includes an "Auto-fetch Location" feature.
- **Multilingual Support:** A language switcher in the header allows users to change the application's language in real-time.
- **Responsive Design:** The UI is fully responsive and optimized for both desktop and mobile devices.

## 4. Project Structure

The project follows a standard Next.js App Router structure. Here are the key directories:

```
/
├── src/
│   ├── app/                    # Main application routes
│   │   ├── dashboard/          # Dashboard page
│   │   ├── input/              # Data input form page
│   │   ├── layout.tsx          # Root layout for the application
│   │   └── page.tsx            # Landing page
│   │
│   ├── ai/                     # Genkit AI flows and configuration
│   │   ├── flows/              # Contains AI logic (e.g., audio-flow.ts)
│   │   └── genkit.ts           # Genkit initialization
│   │
│   ├── components/             # Reusable React components
│   │   ├── ui/                 # Shadcn/UI components
│   │   └── layout/             # Layout components (e.g., Header)
│   │
│   ├── hooks/                  # Custom React hooks (e.g., use-toast)
│   │
│   ├── lib/                    # Utility functions and shared logic
│   │   ├── locales/            # JSON files for i18n
│   │   ├── locales.ts          # Locale configuration
│   │   └── utils.ts            # General utility functions
│
├── public/                     # Static assets (images, fonts, etc.)
│
├── package.json                # Project dependencies and scripts
└── tailwind.config.ts          # Tailwind CSS configuration
```

## 5. Getting Started

To get the project running locally, follow these steps:

1.  **Install Dependencies:**
    Open a terminal in the project's root directory and run:
    ```bash
    npm install
    ```

2.  **Run the Development Server:**
    Once the dependencies are installed, start the Next.js development server:
    ```bash
    npm run dev
    ```

3.  **View the Application:**
    Open your browser and navigate to [http://localhost:9002](http://localhost:9002) to see the application in action.

## 6. Available Scripts

The `package.json` file contains the following important scripts:

-   `npm run dev`: Starts the application in development mode with hot-reloading.
-   `npm run build`: Builds the application for production.
-   `npm run start`: Starts a production server.
-   `npm run lint`: Lints the project files for code quality.
-   `npm run typecheck`: Runs the TypeScript compiler to check for type errors.
