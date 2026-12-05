import "dotenv/config";

// Base URL of the CareerConnect REST API.
// Override with the API_URL environment variable (see .env.example).
export const API_URL = process.env.API_URL || "http://localhost:5000/api";
