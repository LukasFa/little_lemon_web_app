

import React from 'react';
import { Link } from 'react-router-dom'; 

import hero_image from './hero_image.jpg'; 

function CallToAction() {
    return (
        <> 
            <section className="hero-section grid-container">
                <div className="hero-text">
                    <h1>Little Lemon</h1>
                    <h2>Chicago</h2>
                    <p className="lead-text">We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
                    
                    
                    <Link to="/reservations">
                        <button aria-label="On Click: Reserve a table">
                            Reserve a table
                        </button>
                    </Link>

                </div>
                <div className="hero-image">
                    <img 
                        src={hero_image}
                        alt="Servers presenting food" 
                        style={{ 
                            height: '310px', 
                            width: '100%', 
                            objectFit: 'cover' 
                        }}
                    /> 
                </div>
            </section>
        </>
    );
}

export default CallToAction;