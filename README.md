# Padre Gino's Pizza - Complete Intro to React v9

Language: English | [Español](README.es.md)

Project built during Frontend Masters certification course **The Complete Intro to React v9**:
https://frontendmasters.com/courses/complete-react-v9

This repository contains a pizza app built with React and covers the complete workflow shown in the course: modern setup, components, hooks, routing, remote data handling, testing, and quality tooling.

## 1. Course Context and What Was Built

Based on publicly available course information, the main topics include:

- React introduction and fundamentals.
- Modern tooling: Vite, ESLint, Prettier.
- JSX, components, and state with hooks.
- React ecosystem with TanStack Router and TanStack Query.
- Testing with Vitest.
- Wrap-up with modern React practices.

In this project, the app **Padre Gino's Pizza** focuses on:

- Navigating between sections (Home, Contact, Past Orders, Order).
- Fetching remote data (pizza of the day and past orders).
- Submitting a contact form to the backend.
- Managing simple global cart state through context.
- Testing components, hooks, and routes with unit and browser tests.

## 2. Tech Stack

### Core

- React 18
- React DOM
- TanStack Router
- TanStack Query

### Tooling

- Vite
- ESLint
- Prettier

### Testing

- Vitest
- @testing-library/react
- vitest-browser-react
- Playwright (browser test provider)
- happy-dom
- vitest-fetch-mock

## 3. Project Architecture

```text
src/
  App.jsx                 # entrypoint + RouterProvider + QueryClientProvider
  contexts.jsx            # CartContext
  Header.jsx              # navigation and cart counter
  Pizza.jsx               # pizza component
  Cart.jsx                # cart rendering and total
  PizzaOfTheDay.jsx       # pizza of the day widget
  usePizzaOfTheDay.jsx    # custom hook with fetch
  usePriceConverter.jsx   # currency formatting utility
  Modal.jsx               # portal for order detail
  ErrorBoundary.jsx       # render error boundary
  api/
    getPastOrders.js      # GET /api/past-orders?page=N
    getPastOrder.js       # GET /api/past-order/:id
    postContact.js        # POST /api/contact
  routes/
    __root.jsx            # root layout and global providers
    index.lazy.jsx        # home
    contact.lazy.jsx      # contact form
    past.lazy.jsx         # paginated list + order detail modal
    order.lazy.jsx        # current placeholder
  __tests__/
    *.node.test.jsx
    *.browser.test.jsx
```

## 4. Implemented Features

### 4.1 Layout and Global State

- In \_\_root.jsx:
  - CartContext.Provider exposes global cart state.
  - Header + Outlet + PizzaOfTheDay define the shared layout.
  - TanStack Router Devtools and React Query Devtools are enabled.

### 4.2 Home and Navigation

- Home route (/) links to:
  - /order
  - /past
  - /contact

### 4.3 Pizza of the Day

- usePizzaOfTheDay fetches from /api/pizza-of-the-day on mount.
- PizzaOfTheDay displays loading state, then name, description, base price, and image.

### 4.4 Past Orders

- /past route includes:
  - Paginated order fetch (getPastOrders).
  - Single order detail fetch when selecting an ID (getPastOrder).
  - Table view and pagination (Previous / Next).
  - Modal detail with line items, image, and converted prices.
  - ErrorBoundary wrapper for render safety.

### 4.5 Contact

- /contact route uses useMutation for submission.
- Sends name, email, and message through postContact (POST /api/contact).
- Shows success confirmation after submit.

### 4.6 Cart

- Header shows item count from CartContext.
- Cart lists items, computes total, and formats USD values.

## 5. Testing

The project includes tests in two environments:

- \*.node.test.jsx (happy-dom) for components/hooks without a real browser.
- \*.browser.test.jsx (Playwright + Chromium) for browser-like validation.

Covered cases include:

- Header cart counter rendering (0 and 3 items).
- Pizza behavior (image attributes and fallback).
- Cart snapshots (empty and populated cart).
- usePizzaOfTheDay hook (initial state + API call).
- Contact form submission flow and expected payload.

## 6. Available Scripts

```bash
npm run dev         # run Vite dev server
npm run build       # production build
npm run preview     # preview production build
npm run lint        # run linting
npm run format      # run prettier on src
npm run test        # run Vitest
npm run test:ui     # run Vitest UI
npm run coverage    # generate test coverage
```

## 7. Requirements and Local Run

1. Install dependencies:

```bash
npm install
```

2. Start frontend:

```bash
npm run dev
```

3. Ensure local backend/API is available at http://localhost:3000.

Vite proxy configuration includes:

- /api -> http://localhost:3000
- /public -> http://localhost:3000

## 8. Relationship to the Certification

This repository demonstrates the practical goals of the certification:

- Building a real app with modern React.
- Understanding data flow and side effects with hooks.
- Integrating professional ecosystem tools (Router, Query, Vite, ESLint, Prettier).
- Validating behavior with automated tests.

Note: the /order route is still a placeholder (Hello /order!), which suggests this snapshot represents an intermediate or partially final stage of the full course app.

## 9. Author

Santiago Marin
