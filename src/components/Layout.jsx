import React from 'react';
import Navbar from './Navbar';
import HeaderSubnav from './HeaderSubnav';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="app">
      <header className="sticky-header">
        <Navbar />
        <HeaderSubnav />
      </header>
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;

