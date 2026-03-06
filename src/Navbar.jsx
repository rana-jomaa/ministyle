import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "./assets/logo.png";
import { CartContext } from "./CartContext"; 

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const location = useLocation(); 

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm fixed-top">
      <div className="container">
        <Link 
          className="navbar-brand d-flex align-items-center" 
          to="/"
        >
          <img
            src={logo}
            alt="MiniStyle Logo"
            width="40"
            height="40"
            className="me-2"
          />
          <span className="fw-bold">MiniStyle</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link 
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                to="/"
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}
                to="/products"
              >
                Products
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${location.pathname === '/cart' ? 'active' : ''}`}
                to="/cart"
              >
                Cart ({cart.length}) 🛒
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${location.pathname === '/checkout' ? 'active' : ''}`}
                to="/checkout"
              >
                Checkout
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
                to="/about"
              >
                About
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
