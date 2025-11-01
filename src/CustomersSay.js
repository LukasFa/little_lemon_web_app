

import React from 'react';

import customer_1 from './customer_1.png';
import customer_2 from './customer_2.png';
import customer_3 from './customer_3.png';

function CustomersSay() {
  return (
    <section className="testimonials-section grid-container">
      <h2>Testimonials</h2>
      
      <div className="testimonials-grid specials-grid">
        
       
        <article className="testimonial-card">
          <p className="rating">⭐ ⭐ ⭐ ⭐ ⭐</p>
          <div className="reviewer-details">
            <img 
              src={customer_1} 
              alt="Charlie S."
              style={{ 
                height: '100px', 
                width: '50%', 
                objectFit: 'cover' 
              }}
            />
            <h4>Charlie S.</h4>
          </div>
          <p>"Excellent food, delivery right on time"</p>
        </article>
        
        
        <article className="testimonial-card">
          <p className="rating">⭐ ⭐ ⭐ ⭐ ⭐</p>
          <div className="reviewer-details">
            <img 
              src={customer_3} 
              alt="Sarah P."
              style={{ 
                height: '100px', 
                width: '50%', 
                objectFit: 'cover' 
              }}
            />
            <h4>Sarah P.</h4>
          </div>
          <p>"Great experience, will order again."</p>
        </article>

        
        <article className="testimonial-card">
          <p className="rating">⭐ ⭐ ⭐ ⭐ ⭐</p>
          <div className="reviewer-details">
            <img 
              src={customer_2} 
              alt="Eric F."
              style={{ 
                height: '100px', 
                width: '50%', 
                objectFit: 'cover' 
              }}
            />
            <h4>Eric F.</h4>
          </div>
          <p>"Everything fine, no problems."</p>
        </article>

      </div>
    </section>
  );
}

export default CustomersSay;