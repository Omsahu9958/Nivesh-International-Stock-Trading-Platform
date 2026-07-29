// components/landing/Support.js
// A simple support/contact page with a ticket form. There's no backend
// persistence for tickets in this project (kept intentionally simple) -
// submitting just confirms receipt on screen. Wire it up to a real
// `/api/support` endpoint if you want to store these in Mongo later.

import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const FAQS = [
  { q: "Is Nivesh real money?", a: "No. Every account starts with a virtual balance for practice trading only." },
  { q: "Where does price data come from?", a: "Live quotes come from the Marketstack API, with generated data as a fallback." },
  { q: "Can I reset my portfolio?", a: "Not yet from the UI, but an admin can reset your account data directly in MongoDB." },
];

const Support = () => {
  const [form, setForm] = useState({ subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <Navbar />

      <div className="container py-5">
        <h1 className="fw-bold mb-4">Support</h1>

        <div className="row g-4">
          <div className="col-lg-6">
            <h5 className="mb-3">Frequently asked questions</h5>
            <div className="accordion" id="faqAccordion">
              {FAQS.map((faq, i) => (
                <div className="accordion-item" key={faq.q}>
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#faq-${i}`}
                    >
                      {faq.q}
                    </button>
                  </h2>
                  <div id={`faq-${i}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body text-muted small">{faq.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-6">
            <div className="nv-card p-4">
              <h5 className="mb-3">Create a support ticket</h5>

              {submitted ? (
                <div className="alert alert-success">
                  Thanks — your ticket has been received. Our team will follow up by email.
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Subject</label>
                    <input
                      className="form-control"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Message</label>
                    <textarea
                      className="form-control"
                      name="message"
                      rows="4"
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <button type="submit" className="btn nv-btn-primary">
                    Submit ticket
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Support;
