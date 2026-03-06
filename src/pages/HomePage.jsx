import React from "react";
import Hero from "../Hero";
import SpecialOffers from "../PartnersCarousel";
import AboutSection from "../AboutSection";
import Products from "../Products";
import NewArrivals from "../NewArrivals";
import Features from "../Features";
import Testimonials from "../Testimonials";
import LimitedOffer from "../LimitedOffer";
import MiniStyleContactSection from "../MiniStyleContactSection";
import BackToTop from "../BackToTop";

const HomePage = () => {
  return (
    <>
      <Hero />
      <SpecialOffers />
      <AboutSection />
      <Products />
      <NewArrivals />
      <Features />
      <Testimonials />
      <LimitedOffer />
      <MiniStyleContactSection />
      <BackToTop />
    </>
  );
};

export default HomePage;
