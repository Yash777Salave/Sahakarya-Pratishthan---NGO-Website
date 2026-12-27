import React, { useEffect, useRef, useState } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import {
  TextField,
  Grid,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Typography,
} from "@mui/material";
import CountUp from "react-countup";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FaHeart,
  FaUsers,
  FaRupeeSign,
  FaCheckCircle,
  FaHandHoldingHeart,
  FaCalendarAlt,
  FaGift,
  FaHandsHelping,
  FaShieldAlt,
  FaGraduationCap,
  FaChalkboardTeacher,
  FaAppleAlt,
  FaArrowDown,
  FaLock,
  FaChartPie,
} from "react-icons/fa";
import api from "../../Config.js/Config";
import ScannerPopup from "../Popups/ScannerPopup";
import "./Donation.css";

const HERO_BANNER_URL =
  "https://plus.unsplash.com/premium_photo-1683140538884-07fb31428ca6?w=1200&auto=format&fit=crop&q=70&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZG9uYXRpb258ZW58MHx8MHx8fDA%3D";

const PRESET_AMOUNTS = ["500", "1000", "2500", "5000"];

const SUPPORT_POINTS = [
  "Provide food and shelter to the underprivileged",
  "Support education for children in need",
  "Offer medical assistance to those who cannot afford it",
  "Empower women and marginalized communities",
  "Create sustainable opportunities for a better future",
];

const HOW_TO_HELP = [
  {
    icon: <FaHandHoldingHeart aria-hidden="true" />,
    title: "One-Time Donation",
    desc: "A small contribution can make a big difference.",
  },
  {
    icon: <FaCalendarAlt aria-hidden="true" />,
    title: "Monthly Giving",
    desc: "Become a recurring donor and support long-term change.",
  },
  {
    icon: <FaGift aria-hidden="true" />,
    title: "In-Kind Donations",
    desc: "Donate food, clothes, books, or medical supplies.",
  },
  {
    icon: <FaHandsHelping aria-hidden="true" />,
    title: "Volunteer With Us",
    desc: "Your time and skills are just as valuable as your donation.",
  },
];

const IMPACT_CARDS = [
  {
    title: "Enrollment",
    desc: "5000+ need directly provided help through 20+ centres our state",
    icon: <FaUsers aria-hidden="true" />,
    theme: "sh-donate-icon--blue",
  },
  {
    title: "Girl Education",
    desc: "55% of total beneficiaries enrolled were girl children, to ensure a fair start for all",
    icon: <FaGraduationCap aria-hidden="true" />,
    theme: "sh-donate-icon--rose",
  },
  {
    title: "Teacher Guide",
    desc: "100% Teachers received training in academic methodologies and blended learning mode",
    icon: <FaChalkboardTeacher aria-hidden="true" />,
    theme: "sh-donate-icon--emerald",
  },
  {
    title: "Academic Performance",
    desc: "500+ Students benefitted from nutrition support interventions",
    icon: <FaAppleAlt aria-hidden="true" />,
    theme: "sh-donate-icon--amber",
  },
];

const DISBURSEMENT_ITEMS = [
  { label: "Project Expenses", pct: 85, display: "85%", barClass: "sh-fill--emerald" },
  { label: "Administrative Cost (Net)", pct: 11, display: "11%", barClass: "sh-fill--blue" },
  { label: "Accumulation for Next Year", pct: 3.66, display: "3.66%", barClass: "sh-fill--amber" },
  { label: "Depreciation", pct: 0.34, display: "0.34%", barClass: "sh-fill--slate" },
];

const COUNTRIES = ["India", "USA", "Canada", "UK", "Australia"];

export default function Donation() {
  const [formData, setFormData] = useState({
    amount: "",
    fullName: "",
    dob: "",
    phone: "",
    address: "",
    panNo: "",
    pinCode: "",
    city: "",
    country: "",
    email: "",
    agreeToTerms: false,
  });

  const [showPaymentPopup, setShowPaymentPopup] = useState(false);
  const [totalDonations, setTotalDonation] = useState(0);
  const [totalDoner, setTotalDoner] = useState(0);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handlePresetClick = (amt) => {
    setFormData((prev) => ({ ...prev, amount: amt }));
    if (errors.amount) {
      setErrors((prev) => ({ ...prev, amount: "" }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    tempErrors.amount = formData.amount ? "" : "Amount is required";
    tempErrors.fullName = formData.fullName ? "" : "Full Name is required.";
    tempErrors.dob = formData ? "" : "Date of Birth is required";
    tempErrors.phone =
      formData.phone && /^[0-9]{10}$/.test(formData.phone)
        ? ""
        : "Valid 10-digit Phone Number is required.";
    tempErrors.email =
      formData.email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)
        ? ""
        : "Valid Email is required.";
    tempErrors.panNo = formData.panNo ? "" : "PAN Number is required";
    tempErrors.address = formData.address ? "" : "Address is required.";
    tempErrors.pinCode = formData.pinCode ? "" : "PIN Code is required.";
    tempErrors.city = formData.city ? "" : "City is required.";
    tempErrors.country = formData.country ? "" : "Country is required.";
    tempErrors.agreeToTerms = formData.agreeToTerms
      ? ""
      : "You must agree to the terms and conditions.";

    setErrors(tempErrors);
    return Object.values(tempErrors).every((error) => error === "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        const { data } = await api.post("/api/donations/create-order", formData);

        if (data.success) {
          setShowPaymentPopup(true);
          setFormData({
            amount: "",
            fullName: "",
            dob: "",
            phone: "",
            address: "",
            panNo: "",
            pinCode: "",
            city: "",
            country: "",
            email: "",
            agreeToTerms: false,
          });
          return;
        }

        toast.error("Failed to create payment. Please try again.");
      } catch (error) {
        console.error("Error processing donation:", error);
        toast.error("Something went wrong. Please try again later.");
      }
    }
  };

  const getTotalDonation = async () => {
    try {
      const { data } = await api.get("/api/donations/total-donation-totalDoner");
      if (data.status && data.data && data.data[0]) {
        setTotalDonation(Number(data.data[0].totalDonations) || 0);
        setTotalDoner(Number(data.data[0].totalDoner) || 0);
      }
    } catch (error) {
      console.error("Error while fetching total donation and donor count:", error);
    }
  };

  useEffect(() => {
    getTotalDonation();
  }, []);

  const handleScrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Navbar />
      <ToastContainer position="top-right" autoClose={5000} />

      <main className="sh-donate-page">
        {/* Hero Banner */}
        <section
          className="sh-donate-hero"
          style={{ backgroundImage: `url('${HERO_BANNER_URL}')` }}
          aria-labelledby="donate-hero-heading"
        >
          <div className="sh-donate-hero-overlay" aria-hidden="true" />
          <div className="sh-donate-hero-glow" aria-hidden="true" />

          <div className="sh-donate-hero-content">
            <div className="sh-donate-hero-icon" aria-hidden="true">
              <FaHeart />
            </div>
            <span className="sh-donate-hero-badge">
              <FaShieldAlt aria-hidden="true" />
              <span>80G Tax Exempt Non-Profit</span>
            </span>
            <h1 id="donate-hero-heading" className="sh-donate-hero-title">
              Every act of kindness brings a smile to someone’s face.
            </h1>
            <p className="sh-donate-hero-subtitle">
              Your donation can help brighten lives and create lasting change.
              Let’s make this happen, one smile at a time!
            </p>
            <button
              type="button"
              className="sh-donate-hero-cta"
              onClick={handleScrollToForm}
            >
              <FaHeart aria-hidden="true" />
              <span>Donate Now</span>
              <FaArrowDown aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Live Impact Stats Strip */}
        <section className="sh-donate-stats-band" aria-label="Live donation totals">
          <div className="sh-donate-container">
            <div className="sh-donate-stats-grid">
              <div className="sh-donate-stat-card">
                <div
                  className="sh-donate-icon-badge sh-donate-icon--orange"
                  aria-hidden="true"
                >
                  <FaRupeeSign />
                </div>
                <div>
                  <p className="sh-donate-stat-label">Total Donations</p>
                  <p className="sh-donate-stat-value">
                    <CountUp end={totalDonations} duration={3} separator="," />
                    <span className="sh-donate-stat-accent">+</span>
                  </p>
                </div>
              </div>

              <div className="sh-donate-stat-card">
                <div
                  className="sh-donate-icon-badge sh-donate-icon--blue"
                  aria-hidden="true"
                >
                  <FaUsers />
                </div>
                <div>
                  <p className="sh-donate-stat-label">Total Donors</p>
                  <p className="sh-donate-stat-value">
                    <CountUp end={totalDoner} duration={3} separator="," />
                    <span className="sh-donate-stat-accent">+</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main 2-Column Content & Form */}
        <section className="sh-donate-band" aria-label="Support Sahakarya Pratishthan">
          <div className="sh-donate-container">
            <div className="sh-donate-main-grid">
              {/* Left Column: Why & How Your Gift Helps */}
              <div className="sh-donate-info-col">
                <article className="sh-donate-info-card sh-donate-info-card--accent">
                  <h2 className="sh-donate-card-title">
                    Your Generosity Can Change a Life
                  </h2>
                  <p className="sh-donate-body">
                    At सहकार्य प्रतिष्ठान, we believe that even the smallest act
                    of kindness can create a ripple effect of change. Your
                    donation is more than just a monetary gift—it’s a lifeline
                    for those who need it most. With your support, we can:
                  </p>
                  <ul className="sh-donate-checklist">
                    {SUPPORT_POINTS.map((point) => (
                      <li key={point}>
                        <FaCheckCircle
                          className="sh-donate-check-icon"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="sh-donate-info-card">
                  <h2 className="sh-donate-card-title">Why Donate?</h2>
                  <p className="sh-donate-body">
                    Every rupee you contribute helps bring hope, dignity, and
                    opportunity to someone’s life. Whether it’s feeding a hungry
                    child, helping a student get an education, or providing
                    urgent medical aid, your donation has a direct and lasting
                    impact.
                  </p>
                </article>

                <article className="sh-donate-info-card">
                  <h2 className="sh-donate-card-title">How You Can Help?</h2>
                  <div className="sh-donate-help-grid">
                    {HOW_TO_HELP.map((way) => (
                      <div key={way.title} className="sh-donate-help-tile">
                        <span className="sh-donate-help-icon">{way.icon}</span>
                        <span className="sh-donate-help-title">{way.title}</span>
                        <p className="sh-donate-help-desc">{way.desc}</p>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="sh-donate-info-card">
                  <h2 className="sh-donate-card-title">
                    Your Contribution Matters
                  </h2>
                  <p className="sh-donate-body">
                    No amount is too small—every donation brings hope to someone
                    in need. Join us in making a difference today! Donate Now
                    and be the reason someone smiles. Together, we can create a
                    better tomorrow! Thank you for your generosity!
                  </p>
                </article>

                <div className="sh-donate-trust-card">
                  <div
                    className="sh-donate-icon-badge sh-donate-icon--emerald"
                    aria-hidden="true"
                  >
                    <FaShieldAlt />
                  </div>
                  <div>
                    <p className="sh-donate-trust-title">
                      80G Tax Benefit Eligible
                    </p>
                    <p className="sh-donate-trust-text">
                      सहकार्य प्रतिष्ठान is a registered non-profit organization
                      eligible for tax benefits under section 80G.
                    </p>
                    <span className="sh-donate-trust-codes">
                      PAN: ACCT7t973G | 80G: ACCT77873GF2025
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Donation Form */}
              <div className="sh-donate-form-card" ref={formRef}>
                <div className="sh-donate-form-head">
                  <div
                    className="sh-donate-icon-badge sh-donate-icon--orange"
                    aria-hidden="true"
                  >
                    <FaHeart />
                  </div>
                  <div>
                    <h2 className="sh-donate-form-title">Make a Donation</h2>
                    <p className="sh-donate-form-sub">
                      Fill in your details below to receive your donation receipt.
                    </p>
                  </div>
                </div>

                <div
                  className="sh-donate-presets"
                  role="group"
                  aria-label="Quick donation amounts"
                >
                  {PRESET_AMOUNTS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      className={`sh-donate-preset-btn ${
                        formData.amount === amt ? "is-selected" : ""
                      }`}
                      onClick={() => handlePresetClick(amt)}
                    >
                      ₹{Number(amt).toLocaleString("en-IN")}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        label="Amount (INR)"
                        name="amount"
                        value={formData.amount}
                        onInput={(e) => {
                          e.target.value = e.target.value.replace(/[^0-9]/g, "");
                        }}
                        onChange={handleChange}
                        fullWidth
                        inputProps={{ maxLength: 10 }}
                        error={!!errors.amount}
                        helperText={errors.amount}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="Full Name"
                        name="fullName"
                        onInput={(e) => {
                          e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                        }}
                        value={formData.fullName}
                        onChange={handleChange}
                        fullWidth
                        error={!!errors.fullName}
                        helperText={errors.fullName}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="Date of Birth"
                        name="dob"
                        type="date"
                        value={formData.dob}
                        onChange={handleChange}
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        error={!!errors.dob}
                        helperText={errors.dob}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="Phone Number"
                        name="phone"
                        onInput={(e) => {
                          e.target.value = e.target.value.replace(/[^0-9]/g, "");
                        }}
                        value={formData.phone}
                        onChange={handleChange}
                        fullWidth
                        inputProps={{ maxLength: 10 }}
                        error={!!errors.phone}
                        helperText={errors.phone}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        fullWidth
                        error={!!errors.email}
                        helperText={errors.email}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <TextField
                        label="Address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        fullWidth
                        inputProps={{ maxLength: 100 }}
                        error={!!errors.address}
                        helperText={errors.address}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="PAN Number"
                        name="panNo"
                        value={formData.panNo}
                        onChange={(e) =>
                          handleChange({
                            target: {
                              name: e.target.name,
                              value: e.target.value.toUpperCase(),
                            },
                          })
                        }
                        fullWidth
                        inputProps={{ maxLength: 10 }}
                        error={!!errors.panNo}
                        helperText={errors.panNo}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="PIN Code"
                        name="pinCode"
                        onInput={(e) => {
                          e.target.value = e.target.value.replace(/[^0-9]/g, "");
                        }}
                        value={formData.pinCode}
                        onChange={handleChange}
                        fullWidth
                        inputProps={{ maxLength: 6 }}
                        error={!!errors.pinCode}
                        helperText={errors.pinCode}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="City"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        fullWidth
                        inputProps={{ maxLength: 20 }}
                        error={!!errors.city}
                        helperText={errors.city}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        select
                        label="Country"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        fullWidth
                        error={!!errors.country}
                        helperText={errors.country}
                      >
                        {COUNTRIES.map((country) => (
                          <MenuItem key={country} value={country}>
                            {country}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>

                    <Grid item xs={12}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            name="agreeToTerms"
                            checked={formData.agreeToTerms}
                            onChange={handleChange}
                            sx={{
                              color: "#e65100",
                              "&.Mui-checked": { color: "#e65100" },
                            }}
                          />
                        }
                        label="You agree that Sahakarya Pratishthan can reach out to you through Whatsapp/email/SMS/Phone to provide information of your donation, campaigns, 80G receipt etc."
                      />
                      {errors.agreeToTerms && (
                        <Typography variant="caption" color="error" display="block">
                          {errors.agreeToTerms}
                        </Typography>
                      )}
                    </Grid>

                    <Grid item xs={12}>
                      <button type="submit" className="sh-donate-submit-btn">
                        <FaLock aria-hidden="true" />
                        <span>Proceed to Payment</span>
                      </button>
                    </Grid>
                  </Grid>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Last Year's Impact */}
        <section
          className="sh-donate-band sh-donate-band--tinted"
          aria-labelledby="donate-impact-heading"
        >
          <div className="sh-donate-container">
            <div className="sh-donate-section-header">
              <span className="sh-donate-badge">
                <FaHeart aria-hidden="true" />
                <span>Proven Impact</span>
              </span>
              <h2 id="donate-impact-heading" className="sh-donate-section-title">
                Last Year’s Impact with{" "}
                <span className="sh-donate-highlight">सहकार्य प्रतिष्ठान</span>
              </h2>
            </div>

            <div className="sh-donate-impact-grid">
              {IMPACT_CARDS.map((card) => (
                <article key={card.title} className="sh-donate-impact-card">
                  <div
                    className={`sh-donate-icon-badge ${card.theme}`}
                    aria-hidden="true"
                  >
                    {card.icon}
                  </div>
                  <h3 className="sh-donate-impact-title">{card.title}</h3>
                  <p className="sh-donate-body">{card.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Disbursement of Funds */}
        <section
          className="sh-donate-band sh-donate-band--warm"
          aria-labelledby="donate-funds-heading"
        >
          <div className="sh-donate-container">
            <div className="sh-donate-section-header">
              <span className="sh-donate-badge">
                <FaChartPie aria-hidden="true" />
                <span>Financial Transparency</span>
              </span>
              <h2 id="donate-funds-heading" className="sh-donate-section-title">
                Disbursement of Funds{" "}
                <span className="sh-donate-highlight">(2020-2021)</span>
              </h2>
            </div>

            <div className="sh-donate-funds-grid">
              {DISBURSEMENT_ITEMS.map((item) => (
                <div key={item.label} className="sh-donate-fund-card">
                  <div className="sh-donate-fund-top">
                    <span className="sh-donate-fund-label">{item.label}</span>
                    <span className="sh-donate-fund-pct">{item.display}</span>
                  </div>
                  <div
                    className="sh-donate-progress-track"
                    role="progressbar"
                    aria-label={`${item.label}: ${item.display}`}
                    aria-valuenow={item.pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className={`sh-donate-progress-fill ${item.barClass}`}
                      style={{ width: `${Math.max(item.pct, 2)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {showPaymentPopup && (
        <ScannerPopup
          open={showPaymentPopup}
          onClose={() => setShowPaymentPopup(false)}
        />
      )}

      <Footer />
    </>
  );
}
