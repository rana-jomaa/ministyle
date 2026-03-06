import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row">
          <div className="col-md-3 mb-3">
            <h4 className="fw-bold">MiniStyle</h4>
            <p className="text-muted">Trendy kids fashion for all ages.</p>
          </div>

          <div className="col-md-3 mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Products
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-white text-decoration-none">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-3 mb-3">
            <h5>Follow Us</h5>
            <div className="d-flex gap-3">
              <a href="#" className="text-white fs-4">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-white fs-4">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-white fs-4">
                <i className="bi bi-twitter"></i>
              </a>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <h5>Contact</h5>
            <p className="text-muted mb-1">info@ministyle.com</p>
            <p className="text-muted">+1 234 567 890</p>
          </div>
        </div>

        <hr className="bg-white" />

        <div className="text-center small text-muted">
          &copy; {new Date().getFullYear()} MiniStyle. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
