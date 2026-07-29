// components/landing/About.js
import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";



const About = () => (
  <div>
    <Navbar />

    <div className="container py-5">
      <div className="row align-items-center g-4 mb-5">
        <div className="col-lg-6">
          <h1 className="fw-bold mb-3">About Nivesh</h1>
          <p className="text-muted">
            Nivesh was built to make investing in international markets approachable.
            We combine live market data with a clean, distraction-free interface so you
            can focus on decisions, not clutter.
          </p>
          <p className="text-muted mb-0">
            This project is a learning-focused clone inspired by modern discount
            brokerage platforms, built end-to-end &mdash; frontend, backend, database and
            market-data integration &mdash; by <strong>Om Sahu</strong>.
          </p>
        </div>
        <div className="col-lg-6 text-center">
          <img
            src="/images/about.jpg"
            alt="About Nivesh"
            className="img-fluid rounded-4 shadow-sm"
          />
        </div>
      </div>

      <div className="nv-card col-7 about-creator-card p-4 text-center mx-auto">
          <h3 className="fw-bold text-center mb-4">Created By</h3>
          <div className="d-flex align-items-center justify-content-center flex-wrap gap-4">
            <img
              src="/images/Omsahu.png"
              alt="Om Sahu"
              className="creator-photo"
            />
            <div className="text-md-start text-center">
              <h2 className="mb-1">Om Sahu</h2>
              <div className="text-muted small">Developer & Designer</div>
              <p className="text-muted mt-3 mb-0">
                Passionate about clean interfaces and usable investing experiences.
              </p>
            </div>
          </div>
        </div>
    </div>

    <Footer />
  </div>
);

export default About;
