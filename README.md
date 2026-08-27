# Travel Unbounded

## Overview

A small production-style travel company website built for the Travel
Unbounded full-stack developer assignment. It demonstrates the full flow:

```
Form → Client Validation → POST /api/enquiry → Server Validation → MongoDB → Response → Confirmation UI
```

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Next.js API Routes (Node.js runtime)
- MongoDB Atlas
- Mongoose
- Deployment: Vercel

## Features

- Responsive marketing pages: Home, About, Contact
- India destinations (Kerala, Himachal Pradesh, Ladakh, Andaman, Goa) and
  International destinations (Kenya, Vietnam, Tanzania, Iceland, Sri Lanka)
  as static/dummy data (`data/destinations.js`) — no database needed for
  this part, per the assignment brief
- Reusable `DestinationCard` / `DestinationSection` components
- Booking enquiry form with client-side validation
- `POST /api/enquiry` route with independent server-side validation
  (never trusts client input)
- MongoDB persistence via a cached Mongoose connection (`lib/mongodb.js`)
  to avoid opening a new connection on every request
- Loading, success and error UI states (no `alert()`)
- Basic per-page SEO metadata

## Project Structure

```
app/
  layout.js              Root layout, global metadata, Navbar/Footer
  page.js                Home page
  about/page.js           About page
  contact/page.js         Contact / enquiry page
  api/enquiry/route.js    POST /api/enquiry
  globals.css
components/
  Navbar.js, Footer.js, Hero.js, CTASection.js
  DestinationCard.js, DestinationSection.js
  EnquiryForm.js          Booking form with validation + API call
data/
  destinations.js         Static destination + pricing data
lib/
  mongodb.js               Cached DB connection helper
  validateEnquiry.js       Shared validation rules (used by form + API)
models/
  Enquiry.js               Mongoose schema for enquiries
```

## Local Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your MongoDB Atlas
connection string:

```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/travel-unbounded?retryWrites=true&w=majority
```

`.env.local` is git-ignored and must never be committed.

## API

### `POST /api/enquiry`

Request body:

```json
{
  "fullName": "Test User",
  "countryCode": "+91",
  "contactNumber": "9876543210",
  "email": "test@example.com",
  "dateOfTravel": "2026-12-01",
  "numberOfPeople": 2,
  "numberOfChildren": 1,
  "hotelCategory": "Deluxe"
}
```

Validation rules (enforced identically on client and server, via
`lib/validateEnquiry.js`):

- `fullName` — required
- `countryCode` — required, format like `+91`
- `contactNumber` — required, 6–14 digits
- `email` — required, valid email format
- `dateOfTravel` — required, must be a future date
- `numberOfPeople` — integer, minimum 1
- `numberOfChildren` — integer, minimum 0 (optional, defaults to 0)
- `hotelCategory` — one of `Standard`, `Deluxe`, `Luxury`

Responses:

- `201` — `{ "success": true, "message": "...", "id": "..." }`
- `400` — `{ "success": false, "message": "Invalid enquiry data.", "errors": { ... } }`
- `500` — `{ "success": false, "message": "Something went wrong..." }`

## Deployment

1. Push this repository to GitHub.
2. Create a MongoDB Atlas cluster and database user; whitelist `0.0.0.0/0`
   (or Vercel's IP ranges) for network access.
3. Import the repository into Vercel.
4. Add the `MONGODB_URI` environment variable in Vercel project settings.
5. Deploy, then open the production URL and submit a test enquiry to
   confirm it's saved in Atlas (check the `enquiries` collection).

Production URL: _add after deploying_
GitHub repository: _add after pushing_

## Assumptions / Scope

- Destination and pricing data is static/dummy, as explicitly allowed by
  the assignment — no database is used for destinations.
- No destination-details page, authentication, admin dashboard, payment
  gateway, or booking engine — explicitly out of scope for this phase.
- Phone validation checks format (digits, length) only, not real-world
  validity/deliverability.
- Currency is shown in INR (₹) for simplicity, since India destinations
  dominate the catalogue.

## Screenshots

_Add screenshots here after running the app locally._
