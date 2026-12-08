# Barber.Co

Barber.Co is a barber studio booking and management app built with React, TypeScript, and Vite. It includes a client booking flow, barber profiles, services, and appointment management.

## Requirements

- Node.js 18 or later
- npm

## Local development

```sh
npm install
npm run dev
```

Vite prints the local development URL after startup.

## Checks and production build

```sh
npm run lint
npm run build
```

Use `npm run preview` to serve the production build locally.

## Data and deployment notes

This version stores app data in the browser's local storage. It does not configure a shared server-side database or send real email notifications, so data is local to the browser and is not synchronized across devices.
