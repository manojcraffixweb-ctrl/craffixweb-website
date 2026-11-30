import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaComments,
  FaCogs,
  FaUserTie,
  FaRocket,
  FaShieldAlt,
  FaClock,
  FaCalendarAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaArrowRight,
  FaLaptopCode,
  FaUndo,
  FaExclamationTriangle
} from "react-icons/fa";

import Container from "../../components/common/Container/Container";
import { sendConsultationEmail } from "../../utils/emailService";
import "./BookConsultation.css";

const enquiryCategoryOptions = [
  "General Business Consultation",
  "Academy Consultation",
  "Career Consultation",
  "Event Consultation"
];

const serviceOptions = [
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "Custom Software Development",
  "Digital Transformation",
  "Cloud Solutions",
  "AI & Automation",
  "Other"
];

const budgetOptions = [
  "Below ₹50,000",
  "₹50,000 – ₹1 Lakh",
  "₹1 Lakh – ₹5 Lakhs",
  "₹5 Lakhs – ₹10 Lakhs",
  "Above ₹10 Lakhs",
  "Not Decided Yet"
];

const initialForm = {
  fullName: "",
  email: "",
  companyName: "",
  phone: "",
  enquiryCategory: "General Business Consultation",
  service: "",
  budget: "",
  date: "",
  projectDescription: "",
  website: "" // Honeypot field for spam prevention
};

function BookConsultation() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialForm);
  const [submittedSummaryData, setSubmittedSummaryData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Minimum selectable date: today in YYYY-MM-DD
  const todayDateString = new Date().toISOString().split("T")[0];

  const validate = (values) => {
    const errs = {};

    if (!values.fullName.trim()) {
      errs.fullName = "Full Name cannot be empty";
    } else if (values.fullName.trim().length < 2) {
      errs.fullName = "Please enter a valid full name";
    }

    if (!values.email.trim()) {
      errs.email = "Business Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errs.email = "Please enter a valid email format (e.g. name@company.com)";
    }

    if (!values.companyName.trim()) {
      errs.companyName = "Company Name is required";
    }

    if (!values.phone.trim()) {
      errs.phone = "Phone Number is required";
    } else {
      const cleaned = values.phone.replace(/[\s\-()+]/g, "");
      if (!/^\d+$/.test(cleaned) || cleaned.length < 7 || cleaned.length > 15) {
        errs.phone = "Please enter a valid phone number (7 to 15 digits)";
      }
    }

    if (!values.service) {
      errs.service = "Please select a service you are interested in";
    }

    if (!values.budget) {
      errs.budget = "Please select a project budget";
    }

    if (!values.date) {
      errs.date = "Preferred Consultation Date is required";
    } else if (values.date < todayDateString) {
      errs.date = "Past dates cannot be selected";
    }

    if (!values.projectDescription.trim()) {
      errs.projectDescription = "Project description cannot be empty";
    } else if (values.projectDescription.trim().length < 10) {
      errs.projectDescription = "Please provide at least 10 characters describing your project";
    }

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const validationErrors = validate(formData);
    if (validationErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validationErrors[name] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError("");

    // Spam honeypot check: If the hidden website input is populated, silently abort
    if (formData.website) {
      return;
    }

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      try {
        const result = await sendConsultationEmail(formData);
        if (result.success) {
          setSubmittedSummaryData({ ...formData, routedTo: result.routedTo });
          setFormData(initialForm);
          setIsSubmitted(true);
          window.scrollTo({ top: 120, behavior: "smooth" });
        } else {
          setSubmitError(result.error);
        }
      } catch (err) {
        console.error("Consultation form submission error:", err);
        setSubmitError(
          "An unexpected error occurred while transmitting your consultation request. Please try again or reach out to info@craffixweb.com directly."
        );
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleReset = () => {
    setFormData(initialForm);
    setErrors({});
    setSubmitError("");
    setIsSubmitted(false);
  };

  return (
    <>
      <Helmet>
        <title>Book a Consultation | CraffixWeb Technologies</title>
        <meta
          name="description"
          content="Schedule a strategic consultation with CraffixWeb Technologies. Discuss your project, explore modern technology solutions, and plan your next digital move."
        />
      </Helmet>

      <div className="book-consultation-page">
        {/* ==================================================
            HERO SECTION (TWO-COLUMN DESIGN)
        ================================================== */}
        <section className="consult-hero-section">
          {/* Ambient Lighting Accents */}
          <div className="hero-glow hero-glow-1" aria-hidden="true" />
          <div className="hero-glow hero-glow-2" aria-hidden="true" />
          <div className="hero-grid-pattern" aria-hidden="true" />

          <Container>
            <div className="consult-hero-grid">
              {/* LEFT SIDE – CONSULTATION INTRODUCTION */}
              <motion.div
                className="consult-hero-left"
                initial={{ opacity: 0, x: -35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55 }}
              >
                <div className="consult-tag-badge">
                  <span className="pulse-dot" />
                  <span>LET'S CONNECT</span>
                </div>

                <h1 className="consult-hero-title">
                  Have an Idea? <br />
                  <span className="gradient-text">Let's Turn It Into Reality.</span>
                </h1>

                <p className="consult-hero-desc">
                  Every great solution starts with a conversation. Connect with our
                  experts to explore your ideas, discuss your business challenges, and
                  discover the right technology solutions to move your business forward.
                </p>

                {/* 4 Consultation Benefits */}
                <div className="consult-benefits-grid">
                  <div className="benefit-card">
                    <div className="benefit-icon-box">
                      <FaComments />
                    </div>
                    <div>
                      <h4>Discuss Your Project</h4>
                      <p>Share your vision, challenges, and goals with senior software engineers.</p>
                    </div>
                  </div>

                  <div className="benefit-card">
                    <div className="benefit-icon-box">
                      <FaCogs />
                    </div>
                    <div>
                      <h4>Explore Technology Solutions</h4>
                      <p>Discover optimal stacks across Web, Mobile, Cloud, and AI architectures.</p>
                    </div>
                  </div>

                  <div className="benefit-card">
                    <div className="benefit-icon-box">
                      <FaUserTie />
                    </div>
                    <div>
                      <h4>Get Expert Guidance</h4>
                      <p>Receive practical advice on technical feasibility, security, and scalability.</p>
                    </div>
                  </div>

                  <div className="benefit-card">
                    <div className="benefit-icon-box">
                      <FaRocket />
                    </div>
                    <div>
                      <h4>Plan Your Next Digital Move</h4>
                      <p>Define clear development milestones, timelines, and measurable outcomes.</p>
                    </div>
                  </div>
                </div>

                {/* Trust Badges & Direct Channels */}
                <div className="consult-trust-pills">
                  <div className="trust-pill">
                    <FaShieldAlt />
                    <span>100% Confidential Discovery</span>
                  </div>
                  <div className="trust-pill">
                    <FaClock />
                    <span>Response within 24 Hours</span>
                  </div>
                  <div className="trust-pill">
                    <FaCheckCircle />
                    <span>Zero Obligation Session</span>
                  </div>
                </div>

                {/* Quick Direct Contacts */}
                <div className="consult-quick-bar">
                  <span className="quick-label">Need immediate answers?</span>
                  <div className="quick-links">
                    <a
                      href="https://wa.me/917200659588"
                      target="_blank"
                      rel="noreferrer"
                      className="quick-link whatsapp"
                      aria-label="Chat on WhatsApp"
                    >
                      <FaWhatsapp />
                      <span>WhatsApp Chat</span>
                    </a>
                    <a
                      href="tel:+917200659588"
                      className="quick-link phone"
                      aria-label="Call +91 72006 59588"
                    >
                      <FaPhoneAlt />
                      <span>+91 72006 59588</span>
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* RIGHT SIDE – CONSULTATION FORM */}
              <motion.div
                className="consult-hero-right"
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
              >
                <div className="consult-card-wrapper" id="consultation-form-card">
                  {!isSubmitted ? (
                    <div className="consult-form-card">
                      <div className="form-card-header">
                        <span className="form-tag">CONSULTATION APPOINTMENT</span>
                        <h2 className="form-card-title">Tell Us About Your Project</h2>
                        <p className="form-card-subtitle">
                          Share a few details and let's explore how we can help.
                        </p>
                      </div>

                      <form className="consultation-form" onSubmit={handleSubmit} noValidate>
                        {/* Row 1: Full Name & Business Email */}
                        <div className="form-row-2">
                          <div className={`form-field ${errors.fullName ? "has-error" : ""}`}>
                            <label htmlFor="fullName">
                              Full Name <span className="req-star">*</span>
                            </label>
                            <input
                              type="text"
                              id="fullName"
                              name="fullName"
                              placeholder="e.g. John Doe"
                              value={formData.fullName}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              autoComplete="name"
                              aria-required="true"
                              aria-invalid={!!errors.fullName}
                            />
                            {errors.fullName && (
                              <span className="error-text" role="alert">
                                {errors.fullName}
                              </span>
                            )}
                          </div>

                          <div className={`form-field ${errors.email ? "has-error" : ""}`}>
                            <label htmlFor="email">
                              Business Email <span className="req-star">*</span>
                            </label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              placeholder="name@company.com"
                              value={formData.email}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              autoComplete="email"
                              aria-required="true"
                              aria-invalid={!!errors.email}
                            />
                            {errors.email && (
                              <span className="error-text" role="alert">
                                {errors.email}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Row 2: Company Name & Phone Number */}
                        <div className="form-row-2">
                          <div className={`form-field ${errors.companyName ? "has-error" : ""}`}>
                            <label htmlFor="companyName">
                              Company Name <span className="req-star">*</span>
                            </label>
                            <input
                              type="text"
                              id="companyName"
                              name="companyName"
                              placeholder="e.g. Acme Innovations"
                              value={formData.companyName}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              autoComplete="organization"
                              aria-required="true"
                              aria-invalid={!!errors.companyName}
                            />
                            {errors.companyName && (
                              <span className="error-text" role="alert">
                                {errors.companyName}
                              </span>
                            )}
                          </div>

                          <div className={`form-field ${errors.phone ? "has-error" : ""}`}>
                            <label htmlFor="phone">
                              Phone Number <span className="req-star">*</span>
                            </label>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              placeholder="e.g. +91 98765 43210"
                              value={formData.phone}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              autoComplete="tel"
                              aria-required="true"
                              aria-invalid={!!errors.phone}
                            />
                            {errors.phone && (
                              <span className="error-text" role="alert">
                                {errors.phone}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Consultation Category */}
                        <div className="form-field">
                          <label htmlFor="enquiryCategory">
                            Consultation Category <span className="req-star">*</span>
                          </label>
                          <div className="select-wrapper">
                            <select
                              id="enquiryCategory"
                              name="enquiryCategory"
                              value={formData.enquiryCategory}
                              onChange={handleChange}
                            >
                              {enquiryCategoryOptions.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Row 3: Service Interested In & Project Budget */}
                        <div className="form-row-2">
                          <div className={`form-field ${errors.service ? "has-error" : ""}`}>
                            <label htmlFor="service">
                              Service Interested In <span className="req-star">*</span>
                            </label>
                            <div className="select-wrapper">
                              <select
                                id="service"
                                name="service"
                                value={formData.service}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                aria-required="true"
                                aria-invalid={!!errors.service}
                              >
                                <option value="">Select a Service...</option>
                                {serviceOptions.map((s) => (
                                  <option key={s} value={s}>
                                    {s}
                                  </option>
                                ))}
                              </select>
                            </div>
                            {errors.service && (
                              <span className="error-text" role="alert">
                                {errors.service}
                              </span>
                            )}
                          </div>

                          <div className={`form-field ${errors.budget ? "has-error" : ""}`}>
                            <label htmlFor="budget">
                              Project Budget <span className="req-star">*</span>
                            </label>
                            <div className="select-wrapper">
                              <select
                                id="budget"
                                name="budget"
                                value={formData.budget}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                aria-required="true"
                                aria-invalid={!!errors.budget}
                              >
                                <option value="">Select Budget Range...</option>
                                {budgetOptions.map((b) => (
                                  <option key={b} value={b}>
                                    {b}
                                  </option>
                                ))}
                              </select>
                            </div>
                            {errors.budget && (
                              <span className="error-text" role="alert">
                                {errors.budget}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Row 4: Preferred Consultation Date */}
                        <div className={`form-field ${errors.date ? "has-error" : ""}`}>
                          <label htmlFor="date">
                            Preferred Consultation Date <span className="req-star">*</span>
                          </label>
                          <div className="date-input-wrapper">
                            <input
                              type="date"
                              id="date"
                              name="date"
                              min={todayDateString}
                              value={formData.date}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              aria-required="true"
                              aria-invalid={!!errors.date}
                            />
                            <FaCalendarAlt className="date-calendar-icon" />
                          </div>
                          {errors.date && (
                            <span className="error-text" role="alert">
                              {errors.date}
                            </span>
                          )}
                        </div>

                        {/* Row 5: Tell Us About Your Project */}
                        <div className={`form-field ${errors.projectDescription ? "has-error" : ""}`}>
                          <label htmlFor="projectDescription">
                            Tell Us About Your Project <span className="req-star">*</span>
                          </label>
                          <textarea
                            id="projectDescription"
                            name="projectDescription"
                            rows={4}
                            placeholder="Tell us about your project, business requirements, goals or challenges..."
                            value={formData.projectDescription}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-required="true"
                            aria-invalid={!!errors.projectDescription}
                          />
                          {errors.projectDescription && (
                            <span className="error-text" role="alert">
                              {errors.projectDescription}
                            </span>
                          )}
                        </div>

                        {/* Hidden Honeypot field for spam prevention */}
                        <input
                          type="text"
                          name="website"
                          tabIndex="-1"
                          autoComplete="off"
                          style={{ display: "none" }}
                          value={formData.website || ""}
                          onChange={handleChange}
                          aria-hidden="true"
                        />

                        {/* Submission Error Banner */}
                        {submitError && (
                          <div className="form-submit-error" role="alert">
                            <FaExclamationTriangle className="error-alert-icon" />
                            <div className="error-alert-content">
                              <strong>Submission Notice:</strong>
                              <p>{submitError}</p>
                            </div>
                          </div>
                        )}

                        {/* SUBMIT BUTTON */}
                        <button
                          type="submit"
                          className="consult-submit-btn"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <span className="btn-spinner" aria-hidden="true" />
                              <span>Sending Consultation Request...</span>
                            </>
                          ) : (
                            <>
                              <span>Request My Consultation</span>
                              <FaArrowRight />
                            </>
                          )}
                        </button>

                        <p className="form-disclaimer">
                          <FaShieldAlt /> Your details are safe with us. We respect your privacy and never share information with third parties.
                        </p>
                      </form>
                    </div>
                  ) : (
                    /* CONFIRMATION STATE */
                    <motion.div
                      className="consult-form-card confirmation-card"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className="success-icon-badge">
                        <FaCheckCircle />
                      </div>

                      <h2 className="confirmation-title">
                        Thank You! Your Consultation Request Has Been Sent.
                      </h2>

                      <div className="confirmation-notice-box success-delivery">
                        <FaCheckCircle className="notice-icon" />
                        <p>
                          Your project details have been successfully transmitted to our team at <strong>{submittedSummaryData.routedTo || "info@craffixweb.com"}</strong>. We will review your requirements and reach out to you within 24 hours.
                        </p>
                      </div>

                      {/* Validated Details Summary */}
                      <div className="submitted-summary">
                        <h3>Submitted Consultation Details:</h3>
                        <ul>
                          <li>
                            <span>Full Name:</span>
                            <strong>{submittedSummaryData.fullName}</strong>
                          </li>
                          <li>
                            <span>Business Email:</span>
                            <strong>{submittedSummaryData.email}</strong>
                          </li>
                          <li>
                            <span>Company Name:</span>
                            <strong>{submittedSummaryData.companyName}</strong>
                          </li>
                          <li>
                            <span>Phone Number:</span>
                            <strong>{submittedSummaryData.phone}</strong>
                          </li>
                          <li>
                            <span>Service Interested In:</span>
                            <strong>{submittedSummaryData.service}</strong>
                          </li>
                          <li>
                            <span>Project Budget:</span>
                            <strong>{submittedSummaryData.budget}</strong>
                          </li>
                          <li>
                            <span>Preferred Date:</span>
                            <strong>{submittedSummaryData.date}</strong>
                          </li>
                          <li>
                            <span>Project Description:</span>
                            <strong>{submittedSummaryData.projectDescription}</strong>
                          </li>
                        </ul>
                      </div>

                      {/* Direct Actions: Contact Us Navigation as required */}
                      <div className="confirmation-actions">
                        <button
                          type="button"
                          className="consult-contact-btn"
                          onClick={() => navigate("/contact")}
                        >
                          <span>Proceed to Contact Us Page</span>
                          <FaArrowRight />
                        </button>

                        <div className="confirmation-quick-contacts">
                          <a
                            href="https://wa.me/919489019726"
                            target="_blank"
                            rel="noreferrer"
                            className="quick-cta-btn whatsapp"
                          >
                            <FaWhatsapp />
                            <span>WhatsApp</span>
                          </a>
                          <a
                            href="tel:+919489019726"
                            className="quick-cta-btn call"
                          >
                            <FaPhoneAlt />
                            <span>Call Now</span>
                          </a>
                        </div>

                        <button
                          type="button"
                          className="consult-reset-btn"
                          onClick={handleReset}
                        >
                          <FaUndo /> Submit Another Consultation Request
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* ==================================================
            "HAVE MORE QUESTIONS?" SECTION
            Clean, premium 3-card horizontal layout
        ================================================== */}
        <section className="have-questions-section">
          <Container>
            <div className="have-questions-header">
              <span className="questions-pill-tag">EXPLORE CRAFFIXWEB</span>
              <h2 className="have-questions-title">Have More Questions?</h2>
              <p className="have-questions-subtitle">
                Explore our services, discover our work, or connect with our team. We're always happy to help.
              </p>
            </div>

            <div className="questions-cards-grid">
              {/* CARD 1: Explore Our Services */}
              <div className="question-card">
                <div className="question-card-accent" />
                <div className="question-icon-container">
                  <FaLaptopCode />
                </div>
                <h3 className="question-card-title">Explore Our Services</h3>
                <p className="question-card-desc">
                  Discover our technology services and find the right digital solutions for your business.
                </p>
                <Link to="/services" className="question-card-link">
                  <span>Explore Services</span>
                  <FaArrowRight className="link-arrow" />
                </Link>
              </div>

              {/* CARD 2: Explore Our Projects */}
              <div className="question-card">
                <div className="question-card-accent" />
                <div className="question-icon-container">
                  <FaRocket />
                </div>
                <h3 className="question-card-title">Explore Our Projects</h3>
                <p className="question-card-desc">
                  Take a look at our projects, capabilities and the digital experiences we've developed.
                </p>
                <Link to="/portfolio" className="question-card-link">
                  <span>View Our Work</span>
                  <FaArrowRight className="link-arrow" />
                </Link>
              </div>

              {/* CARD 3: Connect With Our Team */}
              <div className="question-card">
                <div className="question-card-accent" />
                <div className="question-icon-container">
                  <FaComments />
                </div>
                <h3 className="question-card-title">Connect With Our Team</h3>
                <p className="question-card-desc">
                  Have questions or need guidance? Reach out to our team and let's discuss your requirements.
                </p>
                <Link to="/contact" className="question-card-link">
                  <span>Contact Us</span>
                  <FaArrowRight className="link-arrow" />
                </Link>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}

export default BookConsultation;
