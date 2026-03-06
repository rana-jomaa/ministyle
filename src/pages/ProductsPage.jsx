import React from "react";
import Products from "../Products";
import NewArrivals from "../NewArrivals";
import BackToTop from "../BackToTop";

const ProductsPage = () => {
  return (
    <div className="container-fluid" style={{ paddingTop: "100px" }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1 className="text-center mb-5 fw-bold">Our Products</h1>
          </div>
        </div>
      </div>
      <Products />
      <NewArrivals />
      <BackToTop />
    </div>
  );
};

export default ProductsPage;
