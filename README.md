# aameego EV

Marketing website for **aameego**, the electric fleet management brand of Kar Pragati Technologies Private Limited. Built with React, Vite and Tailwind CSS v4.

## Features

- Fleet solutions tabs (rentals, battery swapping, rider support)
- Fleet technology role tabs (Rider, Supervisor, Fleet admin)
- Case study carousel with dedicated detail pages
- Contact / enquiry page with accessible topic picker and email-draft flow
- Legal notices in an accessible modal dialog
- Responsive layout, reduced-motion support and scroll reveal animations
- Legacy `/fleet` and `/case-studies` routes redirect to the relevant home sections

## Getting started

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev      # start the development server
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Structure

```
src/
  components/
    case-studies/   case study detail layout
    contact/        contact page, enquiry form, topic picker
    layout/         header, footer, legal dialog, scroll progress
    sections/       home page sections
    ui/             shared primitives (Icon, Picture, Label, OfficeAddress)
  data/             site copy and legal notices
  hooks/            client-side router and scroll reveal
  lib/              navigation, style recipes and helpers
  App.jsx           route composition
  index.css         Tailwind theme, base styles and keyframes
```

All routes are handled client-side: `/`, `/#solutions`, `/#platform`, `/#case-studies`, `/contact`, and `/case-studies/:id`.
