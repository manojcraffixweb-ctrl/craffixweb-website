import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiCheckCircle,
  FiAlertCircle,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiPrinter,
  FiShield,
  FiUser,
  FiMail,
  FiPhone,
  FiBookOpen,
} from "react-icons/fi";
import eventService from "../../services/eventService";
import { sendRoutedEmail } from "../../utils/emailService";
import "./PublicRegistrationModal.css";

function PublicRegistrationModal({ event, isOpen, onClose, onRegistrationSuccess }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
    participantType: "Student",
    college: "",
    department: "",
    yearOfStudy: "3rd Year",
    consent: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorNotice, setErrorNotice] = useState("");
  const [confirmedPass, setConfirmedPass] = useState(null);

  if (!isOpen || !event) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrorNotice("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setErrorNotice("Please enter your full name.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setErrorNotice("Please enter a valid email address.");
      return;
    }

    const cleanMobile = formData.mobileNumber.replace(/\D/g, "");
    if (cleanMobile.length < 10) {
      setErrorNotice("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!formData.college.trim()) {
      setErrorNotice("Please enter your College or Organization name.");
      return;
    }

    if (!formData.consent) {
      setErrorNotice("You must agree to the event code of conduct to register.");
      return;
    }

    setIsSubmitting(true);
    setErrorNotice("");

    try {
      const result = eventService.registerPublicParticipant({
        eventId: event.eventId,
        fullName: formData.fullName,
        email: formData.email,
        mobileNumber: formData.mobileNumber,
        participantType: formData.participantType,
        college: formData.college,
        department: formData.department,
        yearOfStudy: formData.yearOfStudy,
      });

      if (result.success) {
        setConfirmedPass(result.registration);
        if (onRegistrationSuccess) {
          onRegistrationSuccess(result.registration);
        }
        sendRoutedEmail({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.mobileNumber,
          company: formData.college,
          enquiryCategory: "Events",
          subject: `${event.title} Registration`,
          message: `Registration ID: ${result.registration.registrationId} | Role: ${formData.participantType} | Dept: ${formData.department} (${formData.yearOfStudy})`,
        });
      } else {
        setErrorNotice(result.error || "Registration could not be completed.");
      }
    } catch {
      setErrorNotice("An unexpected system error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrintPass = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="registration-modal-overlay">
        <motion.div
          className="registration-modal-box"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
        >
          {/* Close Button */}
          <button
            type="button"
            className="modal-close-icon"
            onClick={onClose}
            aria-label="Close Registration Modal"
          >
            <FiX />
          </button>

          {!confirmedPass ? (
            /* REGISTRATION FORM */
            <div className="registration-form-content">
              <div className="modal-top-header">
                <span className="modal-category-badge">{event.category}</span>
                <h2 className="modal-event-title">{event.title}</h2>
                <div className="modal-meta-strip">
                  <span>
                    <FiCalendar className="ico" /> {event.startDate}
                  </span>
                  <span>
                    <FiClock className="ico" /> {event.startTime}
                  </span>
                  <span>
                    <FiMapPin className="ico" /> {event.mode} ({event.venue})
                  </span>
                </div>
              </div>

              {errorNotice && (
                <div className="modal-error-banner">
                  <FiAlertCircle className="error-ico" />
                  <span>{errorNotice}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="public-reg-form">
                <div className="form-fields-grid">
                  {/* Full Name */}
                  <div className="field-group full">
                    <label>Full Name *</label>
                    <div className="input-with-icon">
                      <FiUser className="f-ico" />
                      <input
                        type="text"
                        name="fullName"
                        required
                        placeholder="e.g. Priyanshu Sharma"
                        value={formData.fullName}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="field-group">
                    <label>Email Address *</label>
                    <div className="input-with-icon">
                      <FiMail className="f-ico" />
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="priyanshu@university.edu"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Mobile Number */}
                  <div className="field-group">
                    <label>Mobile Number *</label>
                    <div className="input-with-icon">
                      <FiPhone className="f-ico" />
                      <input
                        type="tel"
                        name="mobileNumber"
                        required
                        placeholder="9876543210"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Participant Type */}
                  <div className="field-group">
                    <label>Participant Type *</label>
                    <select
                      name="participantType"
                      value={formData.participantType}
                      onChange={handleChange}
                      className="select-custom"
                    >
                      <option value="Student">Student</option>
                      <option value="Intern">Intern</option>
                    </select>
                  </div>

                  {/* Year of Study */}
                  <div className="field-group">
                    <label>Year of Study *</label>
                    <select
                      name="yearOfStudy"
                      value={formData.yearOfStudy}
                      onChange={handleChange}
                      className="select-custom"
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                      <option value="Post-Graduate">Post-Graduate</option>
                      <option value="Recent Graduate">Recent Graduate</option>
                    </select>
                  </div>

                  {/* College / Organization */}
                  <div className="field-group full">
                    <label>College / University / Organization *</label>
                    <div className="input-with-icon">
                      <FiBookOpen className="f-ico" />
                      <input
                        type="text"
                        name="college"
                        required
                        placeholder="e.g. National Institute of Technology"
                        value={formData.college}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Course / Department */}
                  <div className="field-group full">
                    <label>Course / Engineering Department *</label>
                    <input
                      type="text"
                      name="department"
                      required
                      placeholder="e.g. B.Tech Computer Science & Engineering"
                      value={formData.department}
                      onChange={handleChange}
                      className="text-input-simple"
                    />
                  </div>
                </div>

                {/* Auto-populated Event Context Pill */}
                <div className="auto-populated-note">
                  <FiShield />
                  <span>
                    Registering for: <strong>{event.title}</strong> (ID: {event.eventId}) &bull; Date: {event.startDate}
                  </span>
                </div>

                {/* Consent */}
                <label className="consent-checkbox-wrap">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                  />
                  <span>
                    I confirm that the details provided are accurate and agree to follow CraffixWeb's event guidelines and code of conduct.
                  </span>
                </label>

                {/* Submit Action */}
                <div className="modal-submit-row">
                  <button type="button" className="modal-cancel-btn" onClick={onClose}>
                    Cancel
                  </button>
                  <button type="submit" className="modal-register-submit-btn" disabled={isSubmitting}>
                    {isSubmitting ? "Generating Registration Pass..." : "Complete Registration"}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* SUCCESS CONFIRMATION PASS */
            <div className="confirmation-pass-container">
              <div className="pass-success-badge">
                <FiCheckCircle className="badge-ico" />
                <h3>Registration Confirmed</h3>
              </div>

              <p className="pass-congrats-text">
                Your seat has been reserved for <strong>{confirmedPass.eventTitle}</strong>.
              </p>

              {/* Printable Ticket Pass Frame */}
              <div className="printable-ticket" id="event-ticket-pass">
                <div className="ticket-top">
                  <span className="ticket-org">CRAFFIXWEB TECHNOLOGIES &bull; OFFICIAL EVENT PASS</span>
                  <div className="ticket-ref-box">
                    <span className="ref-label">PASS REFERENCE</span>
                    <strong className="ref-code">{confirmedPass.registrationId}</strong>
                  </div>
                </div>

                <div className="ticket-body">
                  <h4 className="ticket-event-name">{confirmedPass.eventTitle}</h4>

                  <div className="ticket-grid">
                    <div className="t-item">
                      <span className="t-label">ATTENDEE</span>
                      <strong className="t-val">{confirmedPass.participantName}</strong>
                    </div>
                    <div className="t-item">
                      <span className="t-label">ROLE & TYPE</span>
                      <strong className="t-val">{confirmedPass.participantRole}</strong>
                    </div>
                    <div className="t-item">
                      <span className="t-label">DATE</span>
                      <strong className="t-val">{confirmedPass.eventDate}</strong>
                    </div>
                    <div className="t-item">
                      <span className="t-label">TIME</span>
                      <strong className="t-val">{confirmedPass.eventTime}</strong>
                    </div>
                    <div className="t-item full">
                      <span className="t-label">VENUE / ACCESS MODE</span>
                      <strong className="t-val">
                        {confirmedPass.eventMode}: {event.venue}
                      </strong>
                    </div>
                    <div className="t-item full">
                      <span className="t-label">INSTITUTION</span>
                      <strong className="t-val">{confirmedPass.college}</strong>
                    </div>
                  </div>
                </div>

                <div className="ticket-bottom">
                  <span>Status: Verified & Confirmed</span>
                  <span>Issued: {confirmedPass.registrationDate}</span>
                </div>
              </div>

              {/* Pass Actions */}
              <div className="pass-actions-row">
                <button type="button" className="print-pass-btn" onClick={handlePrintPass}>
                  <FiPrinter /> Print / Save PDF Pass
                </button>
                <button type="button" className="close-done-btn" onClick={onClose}>
                  Done
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default PublicRegistrationModal;
