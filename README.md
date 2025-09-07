# Dog Viewer

A simple React + TypeScript application for browsing random dog images powered by the Dog CEO API. The app shows a main
preview, a strip of random thumbnails to choose from, and a favorites panel where you can add and manage dogs you like.

## Features

- Fetches random dog images from the Dog CEO API
- Main preview card with breed name parsed from the image URL
- Thumbnails row (10 random dogs) — click any thumbnail to show it in the main preview
- Add/remove favorites with a heart icon
- Favorites panel with a scrollable grid; click a favorite to show it in the main preview

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4

## Prerequisites

- Node.js 18 or newer (Node 20+ recommended)
- npm 9+ (comes with Node) or a compatible package manager

## Getting Started (Local Development)

1. Clone the repository
    - git clone <repo-url>
    - `cd dog-viewer`
2. Install dependencies
    - `npm install`
3. Start the development server
    - `npm run dev`
    - Vite will print the local URL (typically http://localhost:5173)

## Scripts (from package.json)

- npm run dev — start dev server
- npm run build — type-check and build production bundle
- npm run preview — preview production build on port 8080
- npm run lint — run ESLint
