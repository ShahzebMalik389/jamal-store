// Base URL of the Express backend (server/).
// Set NEXT_PUBLIC_API_BASE_URL in Vercel; localhost is only for local development.
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") ||
  "http://localhost:5001";
