import emailjs from "@emailjs/browser";
import {
  EMAILJS_CONFIG,
  DEPARTMENT_EMAILS,
  isEmailJsConfigured,
} from "../config/emailjsConfig";

const ACADEMY_KEYWORDS = [
  "academy",
  "course",
  "training",
  "admission",
  "enrol",
  "student",
  "bootcamp",
  "certification",
];

const CAREER_KEYWORDS = [
  "career",
  "job",
  "interview",
  "recruit",
  "intern",
  "placement",
  "talent network",
  "resume",
  "cv",
  "hiring",
];

const EVENT_KEYWORDS = ["event", "innovathon", "hackathon", "workshop"];

/**
 * Resolves department recipient email, template ID, and standardized subject prefix
 * based on enquiry category, context, service, or subject.
 *
 * - Academy / Career / Events -> hr.manoj@craffixweb.com
 * - General / Business / Software / Products / Consultation -> info@craffixweb.com
 */
export function resolveEmailRoute({
  category = "",
  context = "",
  service = "",
  subject = "",
} = {}) {
  const combined = `${category} ${context} ${service} ${subject}`.toLowerCase();

  if (ACADEMY_KEYWORDS.some((kw) => combined.includes(kw))) {
    return {
      department: "ACADEMY",
      toEmail: DEPARTMENT_EMAILS.HR,
      templateId: EMAILJS_CONFIG.HR_TEMPLATE_ID,
      subject: subject
        ? `[CRAFFIXWEB - ACADEMY] ${subject}`
        : "[CRAFFIXWEB - ACADEMY] Course Enquiry",
    };
  }

  if (CAREER_KEYWORDS.some((kw) => combined.includes(kw))) {
    return {
      department: "CAREER",
      toEmail: DEPARTMENT_EMAILS.HR,
      templateId: EMAILJS_CONFIG.HR_TEMPLATE_ID,
      subject: subject
        ? `[CRAFFIXWEB - CAREER] ${subject}`
        : "[CRAFFIXWEB - CAREER] Career Enquiry",
    };
  }

  if (EVENT_KEYWORDS.some((kw) => combined.includes(kw))) {
    return {
      department: "EVENTS",
      toEmail: DEPARTMENT_EMAILS.HR,
      templateId: EMAILJS_CONFIG.HR_TEMPLATE_ID,
      subject: subject
        ? `[CRAFFIXWEB - EVENTS] ${subject}`
        : "[CRAFFIXWEB - EVENTS] Event Enquiry",
    };
  }

  return {
    department: "GENERAL",
    toEmail: DEPARTMENT_EMAILS.GENERAL,
    templateId: EMAILJS_CONFIG.BUSINESS_TEMPLATE_ID,
    subject: subject
      ? `[CRAFFIXWEB - GENERAL] ${subject}`
      : "[CRAFFIXWEB - GENERAL] Business Enquiry",
  };
}

/**
 * Formats file size in human-readable KB/MB for email metadata.
 */
function formatFileSize(bytes) {
  if (!bytes || typeof bytes !== "number") return "N/A";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Converts a small File to a Data URL string (only used when within EmailJS payload limits).
 */
function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Failed to read resume file."));
    reader.readAsDataURL(file);
  });
}

/**
 * Sends a routed enquiry, career application, academy enquiry, or consultation
 * email directly from the frontend using the official @emailjs/browser SDK.
 */
export async function sendRoutedEmail(data) {
  const route = resolveEmailRoute({
    category: data.enquiryCategory || data.category || "",
    context: data.context || "",
    service: data.service || "",
    subject: data.subject || "",
  });

  if (!isEmailJsConfigured(route.templateId)) {
    return {
      success: false,
      isUnconfigured: true,
      routedTo: route.toEmail,
      department: route.department,
      subject: route.subject,
      error: `Email delivery is not currently configured (EmailJS credentials in .env are missing or placeholders). Routing target resolved to ${route.toEmail} with subject "${route.subject}".`,
    };
  }

  const now = new Date();
  const formattedDate = now.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const senderName = (data.fullName || data.name || "").trim();
  const senderEmail = (data.email || "").trim();
  const senderPhone = (data.phone || data.mobileNumber || "").trim();
  const messageBody = (
    data.message ||
    data.projectDescription ||
    ""
  ).trim();

  let resumeAttachment = "";
  const resumeName = data.resumeFile?.name || data.resumeName || "N/A";
  const resumeSize = data.resumeFile
    ? formatFileSize(data.resumeFile.size)
    : "N/A";

  if (data.resumeFile && data.resumeFile.size <= 35 * 1024) {
    try {
      resumeAttachment = await readFileAsDataUrl(data.resumeFile);
    } catch {
      resumeAttachment = "";
    }
  }

  const templateParams = {
    form_type: data.formType || data.enquiryCategory || route.department,
    full_name: senderName || "N/A",
    from_name: senderName || "Website Visitor",
    email: senderEmail,
    reply_to: senderEmail,
    company_name: (data.companyName || data.company || "N/A").trim(),
    phone_number: senderPhone || "N/A",
    enquiry_category: data.enquiryCategory || route.department,
    service_interested: data.service || route.department,
    interested_role: data.role || data.service || "N/A",
    selected_course: data.course || "N/A",
    project_budget: data.budget || "N/A",
    consultation_date: data.date || "N/A",
    resume_name: resumeName,
    resume_size: resumeSize,
    resume_attachment: resumeAttachment,
    project_description: messageBody,
    message: messageBody,
    to_email: route.toEmail,
    recipient_email: route.toEmail,
    department: route.department,
    subject: route.subject,
    submission_time: formattedDate,
  };

  try {
    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      route.templateId,
      templateParams,
      {
        publicKey: EMAILJS_CONFIG.PUBLIC_KEY,
      }
    );

    if (response.status >= 200 && response.status < 300) {
      return {
        success: true,
        routedTo: route.toEmail,
        department: route.department,
        subject: route.subject,
        message: `Your submission has been sent to ${route.toEmail}.`,
      };
    }

    return {
      success: false,
      routedTo: route.toEmail,
      department: route.department,
      subject: route.subject,
      error: `Email service responded with status ${response.status} (${response.text || "Unknown error"}).`,
    };
  } catch (err) {
    return {
      success: false,
      routedTo: route.toEmail,
      department: route.department,
      subject: route.subject,
      error:
        err?.text ||
        err?.message ||
        "A network error occurred while communicating with EmailJS.",
    };
  }
}

/**
 * Convenience wrapper for HR / Recruitment / Academy submissions (hr.manoj@craffixweb.com).
 */
export async function sendHrEmail(data) {
  return sendRoutedEmail({
    ...data,
    enquiryCategory: data.enquiryCategory || "Career",
  });
}

/**
 * Convenience wrapper for General Business / Software / Product submissions (info@craffixweb.com).
 */
export async function sendBusinessEmail(data) {
  return sendRoutedEmail({
    ...data,
    enquiryCategory: data.enquiryCategory || "General Business Enquiry",
  });
}

/**
 * Backward-compatible wrapper for BookConsultation.
 */
export async function sendConsultationEmail(data) {
  return sendRoutedEmail({
    ...data,
    formType: "Book Consultation",
    enquiryCategory: data.enquiryCategory || "General Business Consultation",
    subject:
      data.subject ||
      `${data.enquiryCategory || "Business Consultation"} – ${data.service || "General"}`,
  });
}
