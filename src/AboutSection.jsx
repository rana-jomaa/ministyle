import React from "react";
import aboutImg from "./assets/about-img.jpg";

const AboutSection = () => {
  return (
    <section className="about-section py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h2 className="fw-bold mb-3">About MiniStyle</h2>
            <p className="text-muted mb-4">
              MiniStyle is your ultimate destination for stylish and comfortable
              kids’ clothing. We offer high-quality outfits for babies, boys,
              and girls, crafted with love and care. Our mission is to bring joy
              to every child while making shopping easy and fun for parents.
            </p>
            <a href="#products" className="btn btn-dark">
              Shop Now
            </a>
          </div>

          <div className="col-lg-6">
            <div className="about-img-wrapper position-relative">
              <img
                src={aboutImg}
                alt="MiniStyle Kids"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
