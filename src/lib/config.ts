// Site configuration.

// Where every "Book Free Audit" button sends people.
// Set NEXT_PUBLIC_BOOKING_URL in your environment (e.g. Vercel project settings),
// or just replace the fallback below with your real Cal.com / Calendly link.
// This is the only line you need to change to make booking live.
export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL ?? "https://cal.com/igorbuild/free-audit";
