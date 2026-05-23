import React from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FeaturedProducts from '../components/FeaturedProducts';
import PromoBanner from '../components/PromoBanner';
import DealsSection from '../components/DealsSection';
import Testimonials from '../components/Testimonials';
import BlogSection from '../components/BlogSection';
import '../components/ComponentsExtra.css';


const Home = () => {
  return (
    <div className="home-page">
      <div className="reveal active"><Hero /></div>
      <div className="reveal active"><Categories /></div>
      <div className="reveal active"><FeaturedProducts /></div>
      <div className="reveal active"><PromoBanner /></div>
      <div className="reveal active"><DealsSection /></div>
      <div className="reveal active"><Testimonials /></div>
      <div className="reveal active"><BlogSection /></div>
    </div>
  );
};

export default Home;
