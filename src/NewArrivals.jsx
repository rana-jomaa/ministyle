import React, { useContext } from "react";
import { CartContext } from "./CartContext";

import new1 from "./assets/Kids Hoodie.jpg";
import new2 from "./assets/Summer Dress.jpg";
import new3 from "./assets/Baby Romper.jpg";
import new4 from "./assets/Kids Jeans.jpg";

const newProducts = [
  { id: 1, name: "Kids Hoodie", price: "$30", img: new1 },
  { id: 2, name: "Summer Dress", price: "$28", img: new2 },
  { id: 3, name: "Baby Romper", price: "$20", img: new3 },
  { id: 4, name: "Kids Jeans", price: "$22", img: new4 },
];

const NewArrivals = () => {
  const { addToCart } = useContext(CartContext);

  return (
    <section className="new-arrivals py-5">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold">
          <i className="bi bi-stars"></i> New Arrivals <i className="bi bi-stars"></i>
        </h2>
        <div className="row g-4">
          {newProducts.map((product) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={product.id}>
              <div className="card h-100 shadow-sm border-0 position-relative">
                <span className="badge bg-success position-absolute top-0 start-0 m-2">
                  New
                </span>
                <img
                  src={product.img}
                  className="card-img-top"
                  alt={product.name}
                />
                <div className="card-body text-center">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text text-muted">{product.price}</p>
                  <button
                    className="btn btn-dark btn-sm"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart <i className="bi bi-bag-heart-fill"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
