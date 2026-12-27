import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Grid, TextField, MenuItem } from "@mui/material";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FaEnvelopeOpenText,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaHeart,
  FaUsers,
} from "react-icons/fa";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./Contact.css";

const inquiryTypes = [
  "General Inquiry",
  "Volunteering",
  "Donations",
  "Partnerships",
  "Others",
];
const contactMethods = ["Email", "Phone", "WhatsApp"];

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    inquiryType: "",
    preferredContactMethod: "",
    message: "",
  });

  const [statusMessage, setStatusMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage("");
    setError("");
    setIsSubmitting(true);

    try {
      const response = await axios.post(
        "https://sahakar-pratishatn-ngo-backend-1.onrender.com/api/contacts/contact-us",
        formData
      );
      setStatusMessage(
        response.data.message ||
          "Form submitted successfully! Our team will contact you soon."
      );
      setFormData({
        fullName: "",
        email: "",
        phoneNumber: "",
        inquiryType: "",
        preferredContactMethod: "",
        message: "",
      });
      toast.success(
        "Form submited successfully Our team will contact you soon .",
        {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "light",
        }
      );
    } catch (err) {
      const errorMsg =
        err.response?.data?.error || "Something went wrong. Please try again.";
      setError(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <ToastContainer position="top-right" autoClose={5000} />

      <main className="sh-contact-page">
        {/* Hero Banner */}
        <section
          className="sh-contact-hero"
          aria-labelledby="contact-hero-heading"
        >
          <div className="sh-contact-hero-glow" aria-hidden="true" />
          <div className="sh-contact-hero-content">
            <div className="sh-contact-hero-icon" aria-hidden="true">
              <FaEnvelopeOpenText />
            </div>
            <span className="sh-contact-hero-badge">Get In Touch</span>
            <h1 id="contact-hero-heading" className="sh-contact-hero-title">
              Contact Us
            </h1>
            <p className="sh-contact-hero-subtitle">
              We’d love to hear from you! Reach out for volunteering, donations,
              partnerships, or any general inquiries.
            </p>
          </div>
        </section>

        {/* Main 2-Column Section */}
        <section
          className="sh-contact-main-band"
          aria-label="Contact details and message form"
        >
          <div className="sh-contact-container">
            <div className="sh-contact-grid">
              {/* Left Column: Contact Info */}
              <aside className="sh-contact-info-card">
                <div>
                  <h2 className="sh-contact-card-title">
                    Reach Sahakarya Pratishthan
                  </h2>
                  <p className="sh-contact-card-desc">
                    Connect with our team directly via phone, email, or WhatsApp
                    — or visit us at our Dhule office.
                  </p>
                </div>

                <ul className="sh-contact-details-list">
                  <li className="sh-contact-detail-item">
                    <div
                      className="sh-contact-icon-badge sh-contact-icon--blue"
                      aria-hidden="true"
                    >
                      <FaPhoneAlt />
                    </div>
                    <div className="sh-contact-detail-meta">
                      <span className="sh-contact-detail-label">Phone</span>
                      <a href="tel:09404476136" className="sh-contact-detail-link">
                        09404476136
                      </a>
                    </div>
                  </li>

                  <li className="sh-contact-detail-item">
                    <div
                      className="sh-contact-icon-badge sh-contact-icon--orange"
                      aria-hidden="true"
                    >
                      <FaEnvelope />
                    </div>
                    <div className="sh-contact-detail-meta">
                      <span className="sh-contact-detail-label">Email</span>
                      <a
                        href="mailto:sahakaryapratishthan.joinus@gmail.com"
                        className="sh-contact-detail-link"
                      >
                        sahakaryapratishthan.joinus@gmail.com
                      </a>
                    </div>
                  </li>

                  <li className="sh-contact-detail-item">
                    <div
                      className="sh-contact-icon-badge sh-contact-icon--rose"
                      aria-hidden="true"
                    >
                      <FaMapMarkerAlt />
                    </div>
                    <div className="sh-contact-detail-meta">
                      <span className="sh-contact-detail-label">Address</span>
                      <span className="sh-contact-detail-value">
                        Plot Number 46, Krushi Colony, Aadarsh Nagar, Deopur,
                        Dhule, Maharashtra 424005
                      </span>
                    </div>
                  </li>
                </ul>

                <a
                  href="https://wa.me/919404476136?text=Hi%2C%20I%20would%20like%20to%20connect%20with%20Sahakarya%20Pratishthan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sh-contact-whatsapp-btn"
                  aria-label="Chat with Sahakarya Pratishthan on WhatsApp"
                >
                  <FaWhatsapp aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <div className="sh-contact-quick-links">
                  <Link to="/donate-us" className="sh-contact-quick-link">
                    <FaHeart aria-hidden="true" />
                    <span>Donate Us</span>
                  </Link>
                  <Link to="/team" className="sh-contact-quick-link">
                    <FaUsers aria-hidden="true" />
                    <span>Meet Our Team</span>
                  </Link>
                </div>
              </aside>

              {/* Right Column: Contact Form */}
              <div className="sh-contact-form-card">
                <div className="sh-contact-form-head">
                  <div
                    className="sh-contact-icon-badge sh-contact-icon--orange"
                    aria-hidden="true"
                  >
                    <FaPaperPlane />
                  </div>
                  <div>
                    <h2 className="sh-contact-card-title">Send Us a Message</h2>
                    <p className="sh-contact-card-desc">
                      Fill out the form below and our team will respond promptly.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Full Name"
                        required
                        variant="outlined"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Email"
                        type="email"
                        required
                        variant="outlined"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Phone Number"
                        type="tel"
                        required
                        variant="outlined"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        select
                        fullWidth
                        label="Inquiry Type"
                        required
                        variant="outlined"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleInputChange}
                      >
                        {inquiryTypes.map((type) => (
                          <MenuItem key={type} value={type}>
                            {type}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        select
                        fullWidth
                        label="Preferred Contact Method"
                        required
                        variant="outlined"
                        name="preferredContactMethod"
                        value={formData.preferredContactMethod}
                        onChange={handleInputChange}
                      >
                        {contactMethods.map((method) => (
                          <MenuItem key={method} value={method}>
                            {method}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Message"
                        multiline
                        rows={4}
                        required
                        variant="outlined"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <button
                        type="submit"
                        className="sh-contact-submit-btn"
                        disabled={isSubmitting}
                      >
                        <FaPaperPlane aria-hidden="true" />
                        <span>
                          {isSubmitting ? "Sending Message..." : "Send Message"}
                        </span>
                      </button>
                    </Grid>
                  </Grid>
                </form>

                {statusMessage && (
                  <div
                    className="sh-contact-alert sh-contact-alert--success"
                    role="status"
                  >
                    <FaCheckCircle aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {error && (
                  <div
                    className="sh-contact-alert sh-contact-alert--error"
                    role="alert"
                  >
                    <FaExclamationCircle aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Contact;
