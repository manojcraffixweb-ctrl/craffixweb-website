import { useId, useRef, useState } from "react";
import "./TalentNetwork.css";
import {
  FiArrowRight,
  FiUpload,
  FiFileText,
  FiX,
  FiMail,
} from "react-icons/fi";
import { sendRoutedEmail } from "../../../utils/emailService";
import { DEPARTMENT_EMAILS } from "../../../config/emailjsConfig";

const ROLE_OPTIONS = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Prompt Engineer",
  "AI Engineer",
  "UI/UX Designer",
  "Mobile App Developer",
  "Digital Marketing Executive",
];

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const HR_EMAIL = DEPARTMENT_EMAILS.HR || "hr.manoj@craffixweb.com";

function buildMailtoUrl({ fullName, email, phone, role, resumeName, message }) {
  const subject = `[CRAFFIXWEB - CAREER] Career Enquiry – ${role} (${fullName})`;
  const bodyLines = [
    "Hello CraffixWeb HR Team,",
    "",
    "I would like to submit a career enquiry for future opportunities.",
    "",
    `Full Name: ${fullName}`,
    `Email Address: ${email}`,
    `Phone Number: ${phone}`,
    `Interested Role: ${role}`,
    "Location: Coimbatore, India (On-site)",
    `Resume (PDF): ${resumeName || "To be attached"} (Please attach your PDF resume before sending)`,
    "",
    "Message:",
    message || "N/A",
  ];

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  });

  return `mailto:${HR_EMAIL}?${params.toString()}`;
}

function TalentNetwork() {
  const resumeInputId = useId();
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    message: "",
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError("");
  };

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      return;
    }

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setResumeFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setFormError("Please upload your resume in PDF format (.pdf) only.");
      return;
    }

    if (file.size > MAX_RESUME_BYTES) {
      setResumeFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setFormError("Resume file size must be 5 MB or smaller.");
      return;
    }

    setResumeFile(file);
    setFormError("");
  };

  const clearResume = () => {
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const validateForm = () => {
    const fullName = formData.fullName.trim();
    const email = formData.email.trim();
    const phoneDigits = formData.phone.replace(/[\s\-+()]/g, "");

    if (!fullName) return "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Please enter a valid email address.";
    }
    if (!/^\d{10,15}$/.test(phoneDigits)) {
      return "Please enter a valid 10–15 digit phone number.";
    }
    if (!formData.role) return "Please select an interested role.";
    if (!resumeFile) return "Please upload your resume in PDF format.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitStatus(null);

    const validationError = validateForm();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    setFormError("");
    setIsSubmitting(true);

    const trimmedData = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      role: formData.role,
      resumeName: resumeFile.name,
      message: formData.message.trim(),
    };

    const composedMessage = [
      `Interested Role: ${trimmedData.role}`,
      `Phone: ${trimmedData.phone}`,
      "Location: Coimbatore, India (On-site)",
      `Resume PDF: ${trimmedData.resumeName}`,
      trimmedData.message ? `Message: ${trimmedData.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const result = await sendRoutedEmail({
      fullName: trimmedData.fullName,
      email: trimmedData.email,
      phone: trimmedData.phone,
      formType: "Career Application / Talent Network",
      enquiryCategory: "Career",
      service: trimmedData.role,
      role: trimmedData.role,
      resumeFile,
      resumeName: trimmedData.resumeName,
      subject: `Career Enquiry – ${trimmedData.role}`,
      message: composedMessage,
    });

    setIsSubmitting(false);

    if (result.success) {
      setSubmitStatus({
        type: "success",
        text: "Your career enquiry has been sent successfully. Our recruitment team will review your profile and get back to you.",
      });
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        role: "",
        message: "",
      });
      clearResume();
      return;
    }

    // Fallback: open prefilled mailto draft to HR without faking delivery or exposing email in UI
    const mailtoUrl = buildMailtoUrl(trimmedData);
    window.location.href = mailtoUrl;

    setSubmitStatus({
      type: "info",
      text: `Email service is not configured for direct browser delivery. Your email client has been opened with your prefilled career enquiry. Please attach "${trimmedData.resumeName}" and send the email to complete your submission.`,
      mailtoUrl,
    });
  };

  return (
    <div className="talent-network talent-network--compact" id="talent-network">
      <form className="talent-compact-form" onSubmit={handleSubmit} noValidate>
        <div className="talent-compact-grid">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name *"
            autoComplete="name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address *"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number *"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
            aria-label="Interested Role"
          >
            <option value="" disabled>
              Interested Role *
            </option>
            {ROLE_OPTIONS.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        {/* Resume Upload (PDF) */}
        <div className="talent-upload-row">
          <input
            ref={fileInputRef}
            id={resumeInputId}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleResumeChange}
            className="talent-file-hidden"
          />

          {!resumeFile ? (
            <label
              htmlFor={resumeInputId}
              className="talent-upload-trigger"
            >
              <FiUpload aria-hidden="true" />
              <span>Upload Resume (PDF, max 5 MB) *</span>
            </label>
          ) : (
            <div className="talent-upload-selected">
              <div className="talent-upload-fileinfo">
                <FiFileText aria-hidden="true" />
                <span>{resumeFile.name}</span>
              </div>
              <button
                type="button"
                className="talent-upload-clear"
                onClick={clearResume}
                aria-label="Remove selected resume"
              >
                <FiX />
              </button>
            </div>
          )}
        </div>

        <textarea
          name="message"
          rows={3}
          placeholder="Short Message"
          value={formData.message}
          onChange={handleChange}
        />

        {formError && (
          <div role="alert" className="talent-status talent-status--error">
            {formError}
          </div>
        )}

        <button
          type="submit"
          className="talent-compact-submit"
          disabled={isSubmitting}
        >
          <span>
            {isSubmitting ? "Preparing Enquiry..." : "Submit Career Enquiry"}
          </span>
          <FiArrowRight />
        </button>

        {submitStatus && (
          <div
            role="status"
            className={`talent-status talent-status--${submitStatus.type}`}
          >
            <p className="talent-status-text">{submitStatus.text}</p>
            {submitStatus.mailtoUrl && (
              <a
                href={submitStatus.mailtoUrl}
                className="talent-mailto-fallback"
              >
                <FiMail aria-hidden="true" />
                <span>Open Email Client</span>
              </a>
            )}
          </div>
        )}
      </form>
    </div>
  );
}

export default TalentNetwork;
