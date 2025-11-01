

import React from 'react';
import Nav from './Nav'; 
import logo from './little_lemon_logo.jpg'; 


function Header() {
  return (
    // The main header section of the page
    <header className="grid-container header">
      <section className="logo-container">
        
        <img src={logo} alt="Little Lemon Restaurant Logo" />
      </section>
      
     
      <Nav /> 
    </header>
  );
}

export default Header;