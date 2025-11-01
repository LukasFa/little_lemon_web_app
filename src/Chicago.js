

import React from 'react';

import imageAbout_1 from './imageAbout_1.jpg'; 

function Chicago() {
  return (
    <section className="about-section grid-container">
      
     
      <div className="about-text">
        <h1>Little Lemon</h1>
        <h2>Chicago</h2>
        <p className="lead-text">Hi. We are Mario and Adrian. At Little Lemon, we believe that food is more than just sustenance - it's a way to connect with others and create memories. Our restaurant is a reflection of our values: warmth, hospitality, and a passion for good food. We're dedicated to providing an exceptional dining experience that will leave you feeling like family. Join us for a taste of the Mediterranean.</p>
      </div>

     
      <div className="about-image">
        <img 
          src={imageAbout_1} 
          alt="Kitchen staff working" 
          
          style={{ height: '300px', width: '100%', objectFit: 'cover'}}
        />
      </div>

    </section>
  );
}

export default Chicago;