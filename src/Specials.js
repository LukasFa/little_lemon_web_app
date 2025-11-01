

import React from 'react';

import greek_salad from './greek_salad.jpg'; 
import bruschetta from './bruschetta.jpg';
import lemon_dessert from './lemon_dessert.jpg';

function Specials() {
  return (
    <section className="highlights-section grid-container">
      
      <div className="highlights-header">
        <h2>This week's Specials!</h2>
        <button aria-label="On Click: View online menu">Online Menu</button>
      </div>
      
     
      <div className="specials-grid">
        
        
        <article className="specials-item">
          <img 
            src={greek_salad} 
            alt="A bowl of fresh Greek Salad" 
            loading="lazy"
          />
          <div className="card-content">
            <h3>Greek Salad<span className="price">$12.99</span></h3>
            <p>The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.</p>
            <a href="/order-online">Order a delivery</a>
          </div>
        </article>
        
        
        <article className="specials-item">
          <img 
            src={bruschetta} 
            alt="Slices of grilled bread topped with diced tomatoes and herbs"
            loading="lazy"
          />
          <div className="card-content">
            <h3>Bruschetta<span className="price">$5.99</span></h3>
            <p>Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil. Perfect for sharing!</p>
            <a href="/order-online">Order a delivery</a>
          </div>
        </article>
        
        
        <article className="specials-item">
          <img 
            src={lemon_dessert} 
            alt="A piece of lemon cake topped with frosting" 
            loading="lazy"
          />
          <div className="card-content">
            <h3>Lemon Dessert<span className="price">$5.00</span></h3>
            <p>This comes straight from grandma’s recipe book, every last ingredient has been sourced and is as authentic as can be imagined.</p>
            <a href="/order-online">Order a delivery</a>
          </div>
        </article>
        
      </div>
    </section>
  );
}

export default Specials;