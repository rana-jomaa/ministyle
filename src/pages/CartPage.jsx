import React, { useContext } from "react";
import { CartContext } from "../CartContext";
import BackToTop from "../BackToTop";

const CartPage = () => {
  const { cart } = useContext(CartContext);

  return (
    <div className="container-fluid" style={{ paddingTop: "100px" }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1 className="text-center mb-5 fw-bold">Shopping Cart</h1>
            {cart.length === 0 ? (
              <div className="text-center py-5">
                <h3 className="text-muted">Your cart is empty</h3>
                <p className="text-muted">Add some products to get started!</p>
              </div>
            ) : (
              <div className="row">
                <div className="col-12">
                  <div className="alert alert-info">
                    <h4>Cart Items ({cart.length})</h4>
                    <p>Cart functionality will be implemented in the next phase.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <BackToTop />
    </div>
  );
};

export default CartPage;
