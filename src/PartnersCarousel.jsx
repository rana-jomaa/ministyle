import React, { useEffect, useRef } from "react";
import logo1 from "./assets/1.jpg";
import logo2 from "./assets/2.jpg";
import logo3 from "./assets/3.jpg";
import logo4 from "./assets/4.jpg";
import logo5 from "./assets/5.jpg";
import logo6 from "./assets/6.jpg";
import logo7 from "./assets/7.jpg";
import logo8 from "./assets/8.jpg";
import logo9 from "./assets/9.jpg";
import logo10 from "./assets/10.jpg";


const logos = [logo1, logo2, logo3, logo4, logo5, logo6, logo7, logo8, logo9, logo10];

const PartnersCarousel = () => {
  const trackRef = useRef(null);

  useEffect(() => {
    let position = 0;
    const speed = 1; 
    const track = trackRef.current;

    const animate = () => {
      position -= speed;
      if (position <= -track.scrollWidth / 2) {
        position = 0;
      }
      track.style.transform = `translateX(${position}px)`;
      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <section className="partners-section">
      <div className="slider">
        <div className="slide-track" ref={trackRef}>
          {[...logos, ...logos].map((logo, i) => (
            <div className="slide" key={i}>
              <img src={logo} alt={`Partner ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersCarousel;
