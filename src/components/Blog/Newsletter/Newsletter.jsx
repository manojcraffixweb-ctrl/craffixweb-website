import { useState } from "react";
import "./Newsletter.css";
import Container from "../../common/Container/Container";
import { sendBusinessEmail } from "../../../utils/emailService";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("idle"); // 'idle' | 'success' | 'error'
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus("error");
      setFeedbackMsg("Please provide a valid email address.");
      return;
    }

    setIsSubmitting(true);
    setStatus("idle");
    setFeedbackMsg("");

    const result = await sendBusinessEmail({
      fullName: "Newsletter Subscriber",
      email: trimmedEmail,
      formType: "Blog Newsletter Subscription",
      enquiryCategory: "General Business Enquiry",
      subject: "Newsletter Subscription",
      message: `Newsletter subscription request from ${trimmedEmail}.`,
    });

    setIsSubmitting(false);

    if (result.success) {
      setStatus("success");
      setFeedbackMsg(
        `Subscribed! Your newsletter request has been sent to ${result.routedTo}.`
      );
      setEmail("");
    } else {
      setStatus("error");
      setFeedbackMsg(result.error);
    }
  };

  return (
    <section className="newsletter-section">
      <Container>
        <div className="newsletter-editorial-card">
          <div className="newsletter-content-wrap">
            <span className="newsletter-mini-tag">STAY CONNECTED</span>

            <h2 className="newsletter-headline">
              Never Miss What's Next in Technology.
            </h2>

            <p className="newsletter-subline">
              Get the latest technology insights, development trends and digital
              innovation updates.
            </p>

            <form className="newsletter-subscription-form" onSubmit={handleSubmit}>
              <div className="newsletter-input-group">
                <input
                  type="email"
                  className="newsletter-email-input"
                  placeholder="Enter your business email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  required
                />
                <button
                  type="submit"
                  className="newsletter-submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Subscribing..." : "Subscribe"}
                </button>
              </div>

              {status === "success" && (
                <div className="newsletter-feedback-msg success">
                  {feedbackMsg}
                </div>
              )}

              {status === "error" && (
                <div className="newsletter-feedback-msg error">
                  {feedbackMsg}
                </div>
              )}
            </form>

            <span className="newsletter-privacy-note">
              Stay informed. No unnecessary emails.
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Newsletter;
