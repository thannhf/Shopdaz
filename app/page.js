import Banner from "@/components/Banner";
import Hero from "@/components/Hero";
import NewArrivals from "@/components/NewArrivals";
import PolularProducts from "@/components/PopularProducts";
import React from "react";

const Home = () => {
  return (
    <>
      <Hero />
      <NewArrivals />
      <Banner />
      <PolularProducts />
    </>
  );
};

export default Home;
