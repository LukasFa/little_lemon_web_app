
import React from 'react';

import footer_logo from './little_lemon_logo.jpg'; 

function Footer() {
  return (
    <footer>
      
      <section className="footer-content grid-container">
        
        
        <div>
          <img 
            src={footer_logo} 
            alt="Little Lemon Footer Logo" 
            className="Little-Lemon-Footer-Logo" 
          />
        </div>

        
        <div>
          <h3>DOORMAT NAVIGATION</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/menu">Menu</a></li>
            <li><a href="/reservations">Reservations</a></li>
            <li><a href="/order-online">Order Online</a></li>
            <li><a href="/login">Login</a></li>
          </ul>
        </div>

        
        <div>
          <h3>CONTACT</h3>
          <ul>
            <li>Address: 123 Main St, Chicago</li>
            <li>Phone: (555) 123-4567</li>
            <li>Email: info@littlelemonrestaurants.com</li>
          </ul>
        </div>

        
        <div>
          <h3>Visit our SOCIAL MEDIA</h3>
          <ul>
            <li><a href="https://instagram.com/littlelemonrestaurants">Instagram</a></li>
            <li><a href="https://twitter.com/littlelemonrestaurants">X / Twitter</a></li>
            <li><a href="https://facebook.com/littlelemonrestaurants">Facebook</a></li>
          </ul>
        </div>

      </section>

      
      <div className="copyright">
        <p>&copy; {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;