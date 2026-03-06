import React from "react";
import heroImg from "./assets/hero-bg1.png";

const Hero = () => {
  return (
    <section
      className="hero-section d-flex align-items-center"
      style={{
        backgroundImage: `url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "70vh",
      }}
    >
      <div className="container hero-content">
        <h1 className="display-4 fw-bold mt-5">Welcome to MiniStyle!</h1>
        <p className="lead mb-4">
          Trendy & cute clothing for your little ones 🧸🌈
        </p>
        <a href="/products" className="btn btn-primary btn-lg">
          Shop Now
        </a>
      </div>
    </section>
  );
};

export default Hero;
