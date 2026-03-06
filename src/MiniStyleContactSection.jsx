import React from "react";


import discount1 from "./assets/img1.jpg";
import discount2 from "./assets/img2.jpg";
import discount3 from "./assets/img3.jpg";
import discount4 from "./assets/img4.jpg";

function MiniStyleContactSection() {
  return (
    <section className="mini-style-section py-5">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Column - Discount Images */}
          <div className="col-md-6">
            <div className="row g-3">
              {[discount1, discount2, discount3, discount4].map((img, i) => (
                <div className="col-6" key={i}>
                  <div className="position-relative overflow-hidden rounded shadow-sm discount-img">
                    <img
                      src={img}
                      alt={`Discount ${i + 1}`}
                      className="img-fluid rounded w-100 h-100 object-fit-cover"
                    />
                    <span className="badge bg-danger position-absolute top-0 start-0 m-2 d-flex align-items-center gap-1">
                      <i className="bi bi-tags-fill"></i> Discount
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="col-md-6">
            <div className="p-4 shadow rounded bg-light contact-card">
              <h2 className="mb-3">Contact Us</h2>
              <p className="mb-4 text-muted">
                Fill out the form and we will get back to you shortly.
              </p>
              <form>
                <div className="mb-3">
                  <input type="text" className="form-control" placeholder="Name" />
                </div>
                <div className="mb-3">
                  <input type="email" className="form-control" placeholder="Email" />
                </div>
                <div className="mb-3">
                  <textarea className="form-control" rows="4" placeholder="Message"></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Send
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default MiniStyleContactSection;
