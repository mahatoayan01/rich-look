# Rich Look Beauty Parlour — Official Demo Website

A bespoke, responsive demo website for **Rich Look Beauty Parlour** (*Ladies Only — Hair · Skin · Makeup*), located in LA Village, Spring Fields Colony, Jeedimetla, Hyderabad 500067.

## Features
- **7 Dedicated Pages**: Home, Services, Location, Contact, Book Appointment / Checkout, Owner Login, and Owner Dashboard.
- **Editable Single Data File**: Edit salon hours, services, prices, packages, team placeholders, FAQ, reviews, image paths, and sample bookings in `src/data/salonData.js`.
- **Ladies-Only Service Menu & Booking Cart**: Interactive category filters, search, service bag, date/time slot & stylist selection, and clearly labeled demo payment simulation.
- **Owner Portal (Demo Mode)**: View today's appointments, demo revenue cards, booking statuses (`Pending`, `Confirmed`, `Completed`, `Cancelled`), and simulated payment history.
- **Static Hosting Ready**: Configured for Vercel (`vercel.json`) and Netlify (`public/_redirects`).

## Demo Owner Login
- **Route**: `/owner-login`
- **Username**: `richlook.owner`
- **Password**: `demo@richlook2026`

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
