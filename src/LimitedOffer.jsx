import React, { useState, useEffect } from "react";

import offer1 from "./assets/Kids Jacket.jpg";
import offer2 from "./assets/Girl Dress.jpg";
import offer3 from "./assets/Baby Romper (1).jpg";

const offers = [
  {
    id: 1,
    img: offer1,
    title: "Kids Jacket",
    discount: "30% OFF",
    oldPrice: "$50",
    newPrice: "$35",
  },
  {
    id: 2,
    img: offer2,
    title: "Girls Dress",
    discount: "25% OFF",
    oldPrice: "$40",
    newPrice: "$30",
  },
  {
    id: 3,
    img: offer3,
    title: "Baby Romper",
    discount: "20% OFF",
    oldPrice: "$25",
    newPrice: "$20",
  },
];

const LimitedOfferCarousel = () => {
  const [current, setCurrent] = useState(0);

  const calculateTimeLeft = () => {
    const difference = +new Date("2025-09-30T23:59:59") - +new Date();
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      return null;
    }
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // الأسهم
  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? offers.length - 1 : prev - 1));
  const nextSlide = () =>
    setCurrent((prev) => (prev === offers.length - 1 ? 0 : prev + 1));

  return (
    <section className="limited-offer-carousel py-5 text-center">
      <div className="container">
        <h2 className="mb-4">🔥 Limited Time Offers 🔥</h2>
        <div className="carousel">
          <button className="arrow left" onClick={prevSlide}>
            ❮
          </button>
          {offers.map((offer, index) => (
            <div
              key={offer.id}
              className={`carousel-slide ${index === current ? "active" : ""}`}
            >
              <img src={offer.img} alt={offer.title} className="offer-img" />
              <span className="badge bg-danger">{offer.discount}</span>
              <h3>{offer.title}</h3>
              <p className="price">
                <del>{offer.oldPrice}</del> <strong>{offer.newPrice}</strong>
              </p>
              <div className="countdown">
                {timeLeft ? (
                  <span>
                    {timeLeft.days}d : {timeLeft.hours}h : {timeLeft.minutes}m :{" "}
                    {timeLeft.seconds}s
                  </span>
                ) : (
                  <span>Offer Expired</span>
                )}
              </div>
              <button className="btn btn-dark mt-2">Shop Now</button>
            </div>
          ))}
          <button className="arrow right" onClick={nextSlide}>
            ❯
          </button>
        </div>
      </div>
    </section>
  );
};

export default LimitedOfferCarousel;
