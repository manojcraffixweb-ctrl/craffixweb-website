/**
 * CraffixWeb - EmailJS & Department Routing Configuration
 *
 * Department routing:
 *   - HR / Careers / Academy / Events -> hr.manoj@craffixweb.com
 *   - General / Business / Software / Products / Consultation -> info@craffixweb.com
 */

export const DEPARTMENT_EMAILS = {
  HR: "hr.manoj@craffixweb.com",
  GENERAL: "info@craffixweb.com",
};

export const PUBLIC_CONTACT = {
  PHONE: "+91 94890 19726",
  PHONE_SECONDARY: "+91 95410 64901",
  PHONE_HREF: "tel:+919489019726",
  EMAIL: "info@craffixweb.com",
  EMAIL_HREF: "mailto:info@craffixweb.com",
};

export const EMAILJS_CONFIG = {
  SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  HR_TEMPLATE_ID:
    import.meta.env.VITE_EMAILJS_HR_TEMPLATE_ID ||
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
    "YOUR_EMAILJS_TEMPLATE_ID",
  BUSINESS_TEMPLATE_ID:
    import.meta.env.VITE_EMAILJS_BUSINESS_TEMPLATE_ID ||
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
    "YOUR_EMAILJS_TEMPLATE_ID",
  PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
  RECIPIENT_EMAIL: DEPARTMENT_EMAILS.GENERAL,
  EMAIL_SUBJECT: "[CRAFFIXWEB - GENERAL] Business Enquiry",
};

/**
 * Checks if production EmailJS credentials have been configured.
 */
export const isEmailJsConfigured = (templateId = EMAILJS_CONFIG.TEMPLATE_ID) => {
  const { SERVICE_ID, PUBLIC_KEY } = EMAILJS_CONFIG;
  return (
    SERVICE_ID !== "YOUR_EMAILJS_SERVICE_ID" &&
    templateId !== "YOUR_EMAILJS_TEMPLATE_ID" &&
    PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY" &&
    Boolean(SERVICE_ID && templateId && PUBLIC_KEY)
  );
};
