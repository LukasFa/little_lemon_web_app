

import React from 'react';

function ConfirmedBooking() {
    return (
        <section className="confirmed-booking grid-container">
            <div className="confirmation-content" style={{ textAlign: 'center', padding: '50px' }}>
                <h1 style={{ color: 'var(--color-primary-green)' }}>Booking Confirmed! 🎉</h1>
                <p>A confirmation email has been sent to your inbox.</p>
                <p>We look forward to seeing you at Little Lemon.</p>
            </div>
        </section>
    );
}

export default ConfirmedBooking;