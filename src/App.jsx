import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from "./pages/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import AuthLanding from "./components/AuthLanding";
import Layout from "./components/Layout";
import "./App.css";

// Stubs for other pages
const Shop = () => <div style={{padding: '100px', textAlign: 'center'}}><h2>Shop Page Coming Soon</h2></div>;
const ProductDetails = () => <div style={{padding: '100px', textAlign: 'center'}}><h2>Product Details Page Coming Soon</h2></div>;
const Cart = () => <div style={{padding: '100px', textAlign: 'center'}}><h2>Cart Page Coming Soon</h2></div>;
const BestSellers = () => <div style={{padding: '100px', textAlign: 'center'}}><h2>Best Sellers Coming Soon</h2></div>;
const Blog = () => <div style={{padding: '100px', textAlign: 'center'}}><h2>Blog Coming Soon</h2></div>;
const ContactUs = () => <div style={{padding: '100px', textAlign: 'center'}}><h2>Contact Us Coming Soon</h2></div>;

const AppContent = () => {
  const location = useLocation();
  const isAuthPage = ['/login', '/signup', '/auth'].includes(location.pathname);

  if (isAuthPage) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/auth" element={<AuthLanding />} />
      </Routes>
    );
  }

  // Debug helper: if something crashes, at least show something visible.
  // (White-screen issue ke liye)
  const DebugFallback = () => (
    <div style={{ padding: 24, textAlign: 'center' }}>
      <h2 style={{ color: '#111827' }}>Home failed to render</h2>
      <p style={{ color: '#4b5563' }}>
        Check browser console for errors.
      </p>
    </div>
  );

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/best-sellers" element={<BestSellers />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<DebugFallback />} />
      </Routes>
    </Layout>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
