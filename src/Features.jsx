import React from "react";

const Features = () => {
  return (
    <section className="py-5 bg-light Features">
      <div className="container">
        <h2 className="text-center mb-4 fw-bold">Why Choose MiniStyle?</h2>
        <div className="row text-center">
          <div className="col-md-3 col-sm-6 mb-4">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body">
                <h5 className="card-title "> <i className="bi bi-arrow-right-circle-fill"></i> Fast Delivery</h5>
                <p className="card-text text-muted">
                  Quick & safe delivery right to your doorstep.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3 col-sm-6 mb-4">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body">
                <h5 className="card-title "> <i className="bi bi-arrow-right-circle-fill"></i> High Quality</h5>
                <p className="card-text text-muted">
                  Premium fabrics & stylish designs for kids.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3 col-sm-6 mb-4">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body">
                <h5 className="card-title "> <i className="bi bi-arrow-right-circle-fill"></i> 24/7 Support</h5>
                <p className="card-text text-muted">
                  Our team is always here to assist you.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-3 col-sm-6 mb-4">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body">
                <h5 className="card-title "> <i className="bi bi-arrow-right-circle-fill"></i> Secure Payment</h5>
                <p className="card-text text-muted">
                  100% safe & trusted checkout process.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;