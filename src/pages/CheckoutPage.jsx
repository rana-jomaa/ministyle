import React from "react";
import BackToTop from "../BackToTop";

const CheckoutPage = () => {
  return (
    <div className="container-fluid" style={{ paddingTop: "100px" }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1 className="text-center mb-5 fw-bold">Checkout</h1>
            <div className="row justify-content-center">
              <div className="col-md-8">
                <div className="alert alert-info text-center">
                  <h4>Checkout Coming Soon!</h4>
                  <p>We're working on implementing the checkout process. This feature will be available in the next update.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BackToTop />
    </div>
  );
};

export default CheckoutPage;
