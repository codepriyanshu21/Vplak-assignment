# VPLAK Order Search

A responsive order-search dashboard built with React, JavaScript, and Tailwind CSS. It uses local sample order data and product illustrations; no backend is connected.

## Getting started

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Features

- Search sample orders by order ID, mobile number, buyer name, or email.
- Select a search field using the radio buttons, then submit the search.
- View order, buyer, payment, and product details in responsive cards.
- Use **Generate Invoice** to open the browser print dialog.
- Product illustrations are stored locally in `public/products`.

The navigation links and **Track** button are presentation placeholders and are not connected to application routes or order tracking.

## Project structure

```text
src/
  components/
    NavigationBar.jsx
    OrderCard.jsx
    OrderResults.jsx
    OrderSearchForm.jsx
  data/
    orders.js
  App.jsx
  index.css
  main.jsx
public/
  products/
```

`App.jsx` owns the search state and filters the sample data. UI components are in `src/components`, and editable sample orders are in `src/data/orders.js`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
