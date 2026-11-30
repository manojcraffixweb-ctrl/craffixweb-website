import { useState } from "react";
import {
  FiUser,
  FiUsers,
  FiAward,
  FiCheckCircle,
  FiAlertCircle,
  FiShield,
  FiPrinter,
} from "react-icons/fi";
import eventService from "../../services/eventService";
import { sendRoutedEmail } from "../../utils/emailService";
import "./EventRegistrationForm.css";

const ACADEMIC_YEARS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "Post-Graduate",
];

const DEPARTMENTS = [
  "CSE",
  "IT",
  "ECE",
  "EEE",
  "Mechanical",
  "Civil",
  "AI & DS",
  "Other",
];

const DEGREES = ["B.E.", "B.Tech", "M.E.", "M.Tech", "BCA", "MCA", "B.Sc"];

function EventRegistrationForm({ event, onRegistrationSuccess }) {
  const maxTeamSize = Number(event?.maxTeamSize) || 4;
  const regStatus = eventService.isEventRegistrationOpen(event);

  const [formData, setFormData] = useState({
    studentName: "",
    studentEmail: "",
    studentMobile: "",
    academicYear: "3rd Year",
    department: "CSE",
    degree: "B.Tech",
    college: "",
    teamName: "",
    teamSize: "2",
    projectTopic: "",
    isLeaderSameAsStudent: true,
    teamLeaderName: "",
    teamLeaderEmail: "",
    teamLeaderMobile: "",
    mentorName: "",
    mentorEmail: "",
    consent: false,
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedPass, setConfirmedPass] = useState(null);
  const [emailStatusNote, setEmailStatusNote] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
    setFormError("");
  };

  const validate = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValidMobile = (val) => {
      const digits = (val || "").replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15;
    };

    // A. Student Details
    if (!formData.studentName.trim()) {
      errors.studentName = "Student name is required.";
    }
    if (!emailRegex.test(formData.studentEmail.trim())) {
      errors.studentEmail = "Enter a valid student email ID.";
    }
    if (!isValidMobile(formData.studentMobile)) {
      errors.studentMobile = "Enter a valid 10-digit mobile number.";
    }
    if (!ACADEMIC_YEARS.includes(formData.academicYear)) {
      errors.academicYear = "Select a valid academic year.";
    }
    if (!formData.department.trim()) {
      errors.department = "Select your branch / department.";
    }
    if (!formData.degree.trim()) {
      errors.degree = "Select your degree.";
    }
    if (!formData.college.trim()) {
      errors.college = "College name is required.";
    }

    // B. Team Details
    if (!formData.teamName.trim()) {
      errors.teamName = "Team name is required.";
    }
    const parsedSize = Number(formData.teamSize);
    if (Number.isNaN(parsedSize) || parsedSize < 1 || parsedSize > maxTeamSize) {
      errors.teamSize = `Team size must be between 1 and ${maxTeamSize}.`;
    }
    if (!formData.projectTopic.trim()) {
      errors.projectTopic = "Project / innovation topic is required.";
    }

    // C. Team Leader Details (only if different from registering student)
    if (!formData.isLeaderSameAsStudent) {
      if (!formData.teamLeaderName.trim()) {
        errors.teamLeaderName = "Team leader name is required.";
      }
      if (!emailRegex.test(formData.teamLeaderEmail.trim())) {
        errors.teamLeaderEmail = "Enter a valid team leader email ID.";
      }
      if (!isValidMobile(formData.teamLeaderMobile)) {
        errors.teamLeaderMobile = "Enter a valid 10-digit team leader mobile number.";
      }
    }

    // D. Mentor Details
    if (!formData.mentorName.trim()) {
      errors.mentorName = "Mentor name is required.";
    }
    if (!emailRegex.test(formData.mentorEmail.trim())) {
      errors.mentorEmail = "Enter a valid mentor email ID.";
    }

    // E. Consent
    if (!formData.consent) {
      errors.consent = "You must agree to the event terms and conditions.";
    }

    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError("Please fix the highlighted fields before submitting.");
      return;
    }

    const leaderName = formData.isLeaderSameAsStudent
      ? formData.studentName
      : formData.teamLeaderName;
    const leaderEmail = formData.isLeaderSameAsStudent
      ? formData.studentEmail
      : formData.teamLeaderEmail;
    const leaderMobile = formData.isLeaderSameAsStudent
      ? formData.studentMobile
      : formData.teamLeaderMobile;

    setIsSubmitting(true);
    try {
      const result = eventService.registerPublicParticipant({
        eventId: event.eventId,
        fullName: formData.studentName,
        email: formData.studentEmail,
        mobileNumber: formData.studentMobile,
        participantType: "Student",
        college: formData.college,
        department: formData.department,
        yearOfStudy: formData.academicYear,
        degree: formData.degree,
        teamName: formData.teamName,
        teamSize: Number(formData.teamSize),
        projectTopic: formData.projectTopic,
        teamLeaderName: leaderName,
        teamLeaderEmail: leaderEmail,
        teamLeaderMobile: leaderMobile,
        mentorName: formData.mentorName,
        mentorEmail: formData.mentorEmail,
      });

      if (result.success) {
        setConfirmedPass(result.registration);
        if (onRegistrationSuccess) {
          onRegistrationSuccess(result.registration);
        }
        sendRoutedEmail({
          fullName: formData.studentName,
          email: leaderEmail,
          phone: leaderMobile,
          company: formData.college,
          enquiryCategory: "Events",
          subject: `${event.title} Registration`,
          message: `Registration ID: ${result.registration.registrationId} | Team: ${formData.teamName} (${formData.teamSize} members) | Topic: ${formData.projectTopic} | Mentor: ${formData.mentorName} (${formData.mentorEmail})`,
        }).then((emailRes) => {
          if (emailRes.success) {
            setEmailStatusNote(`Confirmation routed to ${emailRes.routedTo} (${emailRes.subject}).`);
          } else {
            setEmailStatusNote(emailRes.error);
          }
        });
      } else {
        setFormError(result.error || "Registration could not be completed.");
      }
    } catch {
      setFormError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!regStatus.open && !confirmedPass) {
    return (
      <section className="event-reg-section" id="event-registration-section">
        <div className="reg-closed-notice">
          <FiAlertCircle className="closed-ico" />
          <div>
            <h3>Registration Unavailable ({regStatus.reason})</h3>
            <p>
              Public registration for <strong>{event.title}</strong> is currently closed.
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (confirmedPass) {
    return (
      <section className="event-reg-section" id="event-registration-section">
        <div className="reg-success-panel">
          <div className="reg-success-top">
            <div className="reg-success-badge">
              <FiCheckCircle />
              <span>Registration Confirmed</span>
            </div>
            <div className="reg-id-pill">
              <span className="reg-id-label">Registration ID</span>
              <strong className="reg-id-code">{confirmedPass.registrationId}</strong>
            </div>
          </div>

          <h3 className="reg-success-title">
            You are registered for {confirmedPass.eventTitle}!
          </h3>
          <p className="reg-success-sub">
            Save your Registration ID above. No login is required — your seat and team entry are confirmed.
          </p>
          {emailStatusNote && (
            <p className="reg-success-sub" style={{ color: "#93c5fd", fontSize: "0.84rem" }}>
              {emailStatusNote}
            </p>
          )}

          <div className="reg-summary-grid">
            <div className="reg-sum-item">
              <span>Student</span>
              <strong>{confirmedPass.participantName}</strong>
            </div>
            <div className="reg-sum-item">
              <span>Team Name</span>
              <strong>{confirmedPass.teamName || "Individual"}</strong>
            </div>
            <div className="reg-sum-item">
              <span>Team Size</span>
              <strong>{confirmedPass.teamSize || 1} Member(s)</strong>
            </div>
            <div className="reg-sum-item">
              <span>Team Leader</span>
              <strong>{confirmedPass.teamLeaderName}</strong>
            </div>
            <div className="reg-sum-item full">
              <span>Project / Innovation Topic</span>
              <strong>{confirmedPass.projectTopic || "N/A"}</strong>
            </div>
            <div className="reg-sum-item">
              <span>Institution</span>
              <strong>{confirmedPass.college}</strong>
            </div>
            <div className="reg-sum-item">
              <span>Mentor</span>
              <strong>{confirmedPass.mentorName || "N/A"}</strong>
            </div>
          </div>

          <div className="reg-success-actions">
            <button
              type="button"
              className="reg-print-btn"
              onClick={() => window.print()}
            >
              <FiPrinter /> Print Confirmation
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="event-reg-section" id="event-registration-section">
      <div className="reg-form-card">
        <div className="reg-form-header">
          <span className="reg-form-eyebrow">EVENT REGISTRATION</span>
          <h2 className="reg-form-heading">Register for {event.title}</h2>
          <p className="reg-form-sub">
            Complete the sections below to reserve your team spot. No public login required.
          </p>
        </div>

        {formError && (
          <div className="reg-error-banner" role="alert">
            <FiAlertCircle className="err-ico" />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="structured-reg-form" noValidate>
          {/* A. Student Details */}
          <div className="reg-section-block">
            <div className="reg-block-title">
              <FiUser className="block-ico" />
              <h3>A. Student Details</h3>
            </div>

            <div className="reg-fields-grid">
              <div className="reg-field">
                <label htmlFor="studentName">Student Name *</label>
                <input
                  id="studentName"
                  type="text"
                  name="studentName"
                  placeholder="Enter full name"
                  value={formData.studentName}
                  onChange={handleChange}
                />
                {fieldErrors.studentName && (
                  <span className="field-err">{fieldErrors.studentName}</span>
                )}
              </div>

              <div className="reg-field">
                <label htmlFor="studentEmail">Student Email ID *</label>
                <input
                  id="studentEmail"
                  type="email"
                  name="studentEmail"
                  placeholder="student@college.edu"
                  value={formData.studentEmail}
                  onChange={handleChange}
                />
                {fieldErrors.studentEmail && (
                  <span className="field-err">{fieldErrors.studentEmail}</span>
                )}
              </div>

              <div className="reg-field">
                <label htmlFor="studentMobile">Mobile Number *</label>
                <input
                  id="studentMobile"
                  type="tel"
                  name="studentMobile"
                  placeholder="10-digit mobile number"
                  value={formData.studentMobile}
                  onChange={handleChange}
                />
                {fieldErrors.studentMobile && (
                  <span className="field-err">{fieldErrors.studentMobile}</span>
                )}
              </div>

              <div className="reg-field">
                <label htmlFor="academicYear">Academic Year *</label>
                <select
                  id="academicYear"
                  name="academicYear"
                  value={formData.academicYear}
                  onChange={handleChange}
                >
                  {ACADEMIC_YEARS.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
                {fieldErrors.academicYear && (
                  <span className="field-err">{fieldErrors.academicYear}</span>
                )}
              </div>

              <div className="reg-field">
                <label htmlFor="department">Branch / Department *</label>
                <select
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                {fieldErrors.department && (
                  <span className="field-err">{fieldErrors.department}</span>
                )}
              </div>

              <div className="reg-field">
                <label htmlFor="degree">Degree *</label>
                <select
                  id="degree"
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                >
                  {DEGREES.map((deg) => (
                    <option key={deg} value={deg}>
                      {deg}
                    </option>
                  ))}
                </select>
                {fieldErrors.degree && (
                  <span className="field-err">{fieldErrors.degree}</span>
                )}
              </div>

              <div className="reg-field full">
                <label htmlFor="college">College Name *</label>
                <input
                  id="college"
                  type="text"
                  name="college"
                  placeholder="Enter your college / university name"
                  value={formData.college}
                  onChange={handleChange}
                />
                {fieldErrors.college && (
                  <span className="field-err">{fieldErrors.college}</span>
                )}
              </div>
            </div>
          </div>

          {/* B. Team Details */}
          <div className="reg-section-block">
            <div className="reg-block-title">
              <FiUsers className="block-ico" />
              <h3>B. Team Details</h3>
            </div>

            <div className="reg-fields-grid">
              <div className="reg-field">
                <label htmlFor="teamName">Team Name *</label>
                <input
                  id="teamName"
                  type="text"
                  name="teamName"
                  placeholder="e.g. Quantum Builders"
                  value={formData.teamName}
                  onChange={handleChange}
                />
                {fieldErrors.teamName && (
                  <span className="field-err">{fieldErrors.teamName}</span>
                )}
              </div>

              <div className="reg-field">
                <label htmlFor="teamSize">Team Size (Max {maxTeamSize}) *</label>
                <select
                  id="teamSize"
                  name="teamSize"
                  value={formData.teamSize}
                  onChange={handleChange}
                >
                  {Array.from({ length: maxTeamSize }, (_, i) => i + 1).map((sz) => (
                    <option key={sz} value={String(sz)}>
                      {sz} {sz === 1 ? "Member (Solo)" : "Members"}
                    </option>
                  ))}
                </select>
                {fieldErrors.teamSize && (
                  <span className="field-err">{fieldErrors.teamSize}</span>
                )}
              </div>

              <div className="reg-field full">
                <label htmlFor="projectTopic">Selected Project / Innovation Topic *</label>
                <input
                  id="projectTopic"
                  type="text"
                  name="projectTopic"
                  placeholder="e.g. AI-Powered Campus Workflow Automation"
                  value={formData.projectTopic}
                  onChange={handleChange}
                />
                {fieldErrors.projectTopic && (
                  <span className="field-err">{fieldErrors.projectTopic}</span>
                )}
              </div>
            </div>
          </div>

          {/* C. Team Leader Details */}
          <div className="reg-section-block">
            <div className="reg-block-title">
              <FiShield className="block-ico" />
              <h3>C. Team Leader Details</h3>
            </div>

            <label className="leader-toggle-row">
              <input
                type="checkbox"
                name="isLeaderSameAsStudent"
                checked={formData.isLeaderSameAsStudent}
                onChange={handleChange}
              />
              <span>
                Registering student is the Team Leader (uses Student Details above)
              </span>
            </label>

            {formData.isLeaderSameAsStudent ? (
              <div className="leader-inherited-pill">
                Team Leader:{" "}
                <strong>{formData.studentName.trim() || "Student Name"}</strong>{" "}
                ({formData.studentEmail.trim() || "student email"})
              </div>
            ) : (
              <div className="reg-fields-grid">
                <div className="reg-field full">
                  <label htmlFor="teamLeaderName">Team Leader Name *</label>
                  <input
                    id="teamLeaderName"
                    type="text"
                    name="teamLeaderName"
                    placeholder="Enter team leader full name"
                    value={formData.teamLeaderName}
                    onChange={handleChange}
                  />
                  {fieldErrors.teamLeaderName && (
                    <span className="field-err">{fieldErrors.teamLeaderName}</span>
                  )}
                </div>

                <div className="reg-field">
                  <label htmlFor="teamLeaderEmail">Team Leader Email ID *</label>
                  <input
                    id="teamLeaderEmail"
                    type="email"
                    name="teamLeaderEmail"
                    placeholder="leader@college.edu"
                    value={formData.teamLeaderEmail}
                    onChange={handleChange}
                  />
                  {fieldErrors.teamLeaderEmail && (
                    <span className="field-err">{fieldErrors.teamLeaderEmail}</span>
                  )}
                </div>

                <div className="reg-field">
                  <label htmlFor="teamLeaderMobile">Team Leader Mobile Number *</label>
                  <input
                    id="teamLeaderMobile"
                    type="tel"
                    name="teamLeaderMobile"
                    placeholder="10-digit mobile number"
                    value={formData.teamLeaderMobile}
                    onChange={handleChange}
                  />
                  {fieldErrors.teamLeaderMobile && (
                    <span className="field-err">{fieldErrors.teamLeaderMobile}</span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* D. Mentor Details */}
          <div className="reg-section-block">
            <div className="reg-block-title">
              <FiAward className="block-ico" />
              <h3>D. Mentor Details</h3>
            </div>

            <div className="reg-fields-grid">
              <div className="reg-field">
                <label htmlFor="mentorName">Mentor Name *</label>
                <input
                  id="mentorName"
                  type="text"
                  name="mentorName"
                  placeholder="Faculty or industry mentor name"
                  value={formData.mentorName}
                  onChange={handleChange}
                />
                {fieldErrors.mentorName && (
                  <span className="field-err">{fieldErrors.mentorName}</span>
                )}
              </div>

              <div className="reg-field">
                <label htmlFor="mentorEmail">Mentor Email ID *</label>
                <input
                  id="mentorEmail"
                  type="email"
                  name="mentorEmail"
                  placeholder="mentor@college.edu"
                  value={formData.mentorEmail}
                  onChange={handleChange}
                />
                {fieldErrors.mentorEmail && (
                  <span className="field-err">{fieldErrors.mentorEmail}</span>
                )}
              </div>
            </div>
          </div>

          {/* E. Submission */}
          <div className="reg-submit-block">
            <label className="reg-consent-label">
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
              />
              <span>
                I confirm that all details provided are accurate and agree to{" "}
                {event.title} terms, conditions, and CraffixWeb code of conduct.
              </span>
            </label>
            {fieldErrors.consent && (
              <span className="field-err">{fieldErrors.consent}</span>
            )}

            <button
              type="submit"
              className="reg-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting Registration..." : "Submit Registration"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default EventRegistrationForm;
