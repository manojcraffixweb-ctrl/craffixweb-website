import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiX,
  FiUpload,
  FiCheckCircle,
  FiAlertCircle,
  FiFileText,
} from "react-icons/fi";
import { sendRoutedEmail } from "../../../utils/emailService";
import "./JobModals.css";

const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];
const MAX_FILE_BYTES = 5 * 1024 * 1024;

function JobApplicationModal({ job, allJobs, onClose }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
    applyingFor: job?.title || allJobs[0]?.title || "",
    currentLocation: "",
    experienceLevel: "",
    technicalSkills: "",
    linkedinUrl: "",
    portfolioUrl: "",
    coverLetter: "",
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      return;
    }

    const lower = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: "Please upload a PDF, DOC, or DOCX file.",
      }));
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setResumeFile(null);
      setErrors((prev) => ({
        ...prev,
        resume: "Resume file size must be 5 MB or smaller.",
      }));
      return;
    }

    setResumeFile(file);
    setErrors((prev) => ({ ...prev, resume: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Full Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    const digits = form.mobileNumber.replace(/[\s\-+()]/g, "");
    if (!/^\d{10,15}$/.test(digits)) {
      next.mobileNumber = "Enter a valid 10–15 digit mobile number.";
    }
    if (!form.applyingFor) next.applyingFor = "Please select a role.";
    if (!form.currentLocation.trim()) {
      next.currentLocation = "Current location is required.";
    }
    if (!form.experienceLevel) {
      next.experienceLevel = "Please select your experience level.";
    }
    if (!form.technicalSkills.trim()) {
      next.technicalSkills = "Please list your key technical skills.";
    }
    if (
      form.linkedinUrl.trim() &&
      !/^https?:\/\/.+/i.test(form.linkedinUrl.trim())
    ) {
      next.linkedinUrl = "Enter a valid URL starting with http:// or https://.";
    }
    if (
      form.portfolioUrl.trim() &&
      !/^https?:\/\/.+/i.test(form.portfolioUrl.trim())
    ) {
      next.portfolioUrl = "Enter a valid URL starting with http:// or https://.";
    }
    if (!resumeFile) {
      next.resume = "Please upload your resume (PDF, DOC, or DOCX).";
    }
    if (!form.coverLetter.trim()) {
      next.coverLetter = "Please include a brief cover letter or note.";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitState(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const submissionDate = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    const formattedDetails = [
      `Job Position: ${form.applyingFor}`,
      `Applicant Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Mobile: ${form.mobileNumber.trim()}`,
      `Current Location: ${form.currentLocation.trim()}`,
      `Experience Level: ${form.experienceLevel}`,
      `Technical Skills: ${form.technicalSkills.trim()}`,
      `LinkedIn: ${form.linkedinUrl.trim() || "Not provided"}`,
      `Portfolio / GitHub: ${form.portfolioUrl.trim() || "Not provided"}`,
      `Resume File: ${resumeFile.name} (${Math.round(resumeFile.size / 1024)} KB)`,
      `Submission Date: ${submissionDate}`,
      ``,
      `Cover Letter / Additional Information:`,
      form.coverLetter.trim(),
    ].join("\n");

    const result = await sendRoutedEmail({
      enquiryCategory: "Career Job Application",
      context: `Career Application - ${form.applyingFor}`,
      service: form.applyingFor,
      subject: `Job Application – ${form.applyingFor} – ${form.fullName.trim()}`,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.mobileNumber.trim(),
      message: formattedDetails,
    });

    setSubmitting(false);

    if (result.success) {
      setSubmitState({
        type: "success",
        message: `Application submitted for ${form.applyingFor} and routed to ${result.routedTo}.`,
      });
    } else {
      setSubmitState({
        type: "error",
        message:
          result.error ||
          "Unable to send application right now. Please verify email configuration.",
      });
    }
  };

  return (
    <div
      className="job-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-apply-title"
    >
      <motion.div
        className="job-modal-card job-modal-card--form"
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="job-modal-close"
          onClick={onClose}
          aria-label="Close application form"
        >
          <FiX />
        </button>

        <div className="job-apply-header">
          <span className="job-modal-dept">CAREER APPLICATION</span>
          <h2 id="job-apply-title">Apply for {form.applyingFor}</h2>
          <p>
            Applications are reviewed by our HR team (
            <strong>hr.manoj@craffixweb.com</strong>).
          </p>
        </div>

        {submitState?.type === "success" ? (
          <div className="job-submit-success">
            <FiCheckCircle className="job-success-icon" />
            <h3>Application Submitted</h3>
            <p>{submitState.message}</p>
            <button type="button" className="job-btn-primary" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="job-apply-form" onSubmit={handleSubmit} noValidate>
            <div className="job-form-grid">
              <div className="job-field">
                <label htmlFor="app-fullName">Full Name *</label>
                <input
                  id="app-fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                />
                {errors.fullName && <span className="job-error">{errors.fullName}</span>}
              </div>

              <div className="job-field">
                <label htmlFor="app-email">Email Address *</label>
                <input
                  id="app-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
                {errors.email && <span className="job-error">{errors.email}</span>}
              </div>

              <div className="job-field">
                <label htmlFor="app-mobile">Mobile Number *</label>
                <input
                  id="app-mobile"
                  name="mobileNumber"
                  type="tel"
                  value={form.mobileNumber}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                />
                {errors.mobileNumber && (
                  <span className="job-error">{errors.mobileNumber}</span>
                )}
              </div>

              <div className="job-field">
                <label htmlFor="app-role">Applying For *</label>
                <select
                  id="app-role"
                  name="applyingFor"
                  value={form.applyingFor}
                  onChange={handleChange}
                >
                  {allJobs.map((j) => (
                    <option key={j.id} value={j.title}>
                      {j.title}
                    </option>
                  ))}
                </select>
                {errors.applyingFor && (
                  <span className="job-error">{errors.applyingFor}</span>
                )}
              </div>

              <div className="job-field">
                <label htmlFor="app-location">Current Location *</label>
                <input
                  id="app-location"
                  name="currentLocation"
                  type="text"
                  value={form.currentLocation}
                  onChange={handleChange}
                  placeholder="City, State"
                />
                {errors.currentLocation && (
                  <span className="job-error">{errors.currentLocation}</span>
                )}
              </div>

              <div className="job-field">
                <label htmlFor="app-exp">Experience Level *</label>
                <select
                  id="app-exp"
                  name="experienceLevel"
                  value={form.experienceLevel}
                  onChange={handleChange}
                >
                  <option value="">Select experience</option>
                  <option value="Fresher (0–1 Years)">Fresher (0–1 Years)</option>
                  <option value="1–2 Years">1–2 Years</option>
                  <option value="2–4 Years">2–4 Years</option>
                  <option value="4+ Years">4+ Years</option>
                </select>
                {errors.experienceLevel && (
                  <span className="job-error">{errors.experienceLevel}</span>
                )}
              </div>

              <div className="job-field job-field--full">
                <label htmlFor="app-skills">Technical Skills *</label>
                <input
                  id="app-skills"
                  name="technicalSkills"
                  type="text"
                  value={form.technicalSkills}
                  onChange={handleChange}
                  placeholder="e.g., React, Node.js, MongoDB, Python, Figma"
                />
                {errors.technicalSkills && (
                  <span className="job-error">{errors.technicalSkills}</span>
                )}
              </div>

              <div className="job-field">
                <label htmlFor="app-linkedin">LinkedIn Profile URL</label>
                <input
                  id="app-linkedin"
                  name="linkedinUrl"
                  type="url"
                  value={form.linkedinUrl}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/in/username"
                />
                {errors.linkedinUrl && (
                  <span className="job-error">{errors.linkedinUrl}</span>
                )}
              </div>

              <div className="job-field">
                <label htmlFor="app-portfolio">Portfolio / GitHub URL</label>
                <input
                  id="app-portfolio"
                  name="portfolioUrl"
                  type="url"
                  value={form.portfolioUrl}
                  onChange={handleChange}
                  placeholder="https://github.com/username"
                />
                {errors.portfolioUrl && (
                  <span className="job-error">{errors.portfolioUrl}</span>
                )}
              </div>

              <div className="job-field job-field--full">
                <label htmlFor="app-resume">Upload Resume (PDF/DOC/DOCX) *</label>
                <label htmlFor="app-resume" className="job-file-drop">
                  <FiUpload />
                  <span>
                    {resumeFile
                      ? `${resumeFile.name} (${Math.round(resumeFile.size / 1024)} KB)`
                      : "Click to upload PDF, DOC, or DOCX (max 5 MB)"}
                  </span>
                  <input
                    id="app-resume"
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileChange}
                  />
                </label>
                {resumeFile && (
                  <span className="job-file-ready">
                    <FiFileText /> Ready: {resumeFile.name}
                  </span>
                )}
                {errors.resume && <span className="job-error">{errors.resume}</span>}
              </div>

              <div className="job-field job-field--full">
                <label htmlFor="app-cover">
                  Cover Letter / Additional Information *
                </label>
                <textarea
                  id="app-cover"
                  name="coverLetter"
                  rows={3}
                  value={form.coverLetter}
                  onChange={handleChange}
                  placeholder="Tell us why you are a great fit for this role..."
                />
                {errors.coverLetter && (
                  <span className="job-error">{errors.coverLetter}</span>
                )}
              </div>
            </div>

            {submitState?.type === "error" && (
              <div className="job-submit-error" role="alert">
                <FiAlertCircle />
                <span>{submitState.message}</span>
              </div>
            )}

            <div className="job-modal-footer">
              <button
                type="button"
                className="job-btn-secondary"
                onClick={onClose}
                disabled={submitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="job-btn-primary"
                disabled={submitting}
              >
                {submitting ? "Submitting Application..." : "Submit Application"}
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}

export default JobApplicationModal;
