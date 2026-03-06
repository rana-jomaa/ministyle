import React from "react";
import AboutSection from "../AboutSection";
import Features from "../Features";
import Testimonials from "../Testimonials";
import BackToTop from "../BackToTop";

const AboutPage = () => {
  return (
    <div style={{ paddingTop: "100px" }}>
      <AboutSection />
      <Features />
      <Testimonials />
      <BackToTop />
    </div>
  );
};

export default AboutPage;
