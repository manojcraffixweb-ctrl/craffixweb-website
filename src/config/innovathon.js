// Official INNOVATHON 2026 portal (separate Netlify site + backend).
// Set VITE_INNOVATHON_URL in Netlify > Site settings > Environment variables.
const raw = import.meta.env.VITE_INNOVATHON_URL || "https://innovathon2026.netlify.app/";

export const INNOVATHON_PORTAL_URL = raw.replace(/\/+$/, "");
export const INNOVATHON_APPLY_URL = `${INNOVATHON_PORTAL_URL}/apply`;
export const INNOVATHON_LOGIN_URL = `${INNOVATHON_PORTAL_URL}/login`;

// Where should the "Register" buttons go for an event?
export function getRegistrationUrl(event) {
  return event && event.registrationUrl ? event.registrationUrl : null;
}
