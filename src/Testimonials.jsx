// src/Testimonials.jsx
import React from "react";
import user1 from "./assets/user1.jpg";
import user2 from "./assets/user1.jpg";
import user3 from "./assets/user1.jpg";

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah A.",
      feedback: "The clothes are amazing! My daughter loved them 💖",
      img: user1,
    },
    {
      name: "Mona K.",
      feedback: "High quality and fast delivery. Will shop again!",
      img: user2,
    },
    {
      name: "Layla S.",
      feedback: "The customer support is super helpful and kind.",
      img: user3,
    },
  ];

  return (
    <section className="py-5 Testimonials bg-light">
      <div className="container">
        <h2 className="text-center mb-4 fw-bold">What Our Customers Say</h2>
        <div className="row">
          {reviews.map((review, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card shadow-sm h-100 border-0 text-center p-3">
                <img
                  src={review.img}
                  alt={review.name}
                  className=" mx-auto mb-3"
                
                />
                <h5 className="fw-semibold">{review.name}</h5>
                <p className="text-muted">"{review.feedback}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;