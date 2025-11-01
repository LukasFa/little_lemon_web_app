

import React from 'react';
import BookingForm from './BookingForm'; 

function BookingPage({ availableTimes, dispatch, submitForm }) { 
  return (
    <main className="grid-container">
      <h1>Reserve a Table</h1>
      <BookingForm 
          availableTimes={availableTimes}
          dispatch={dispatch}
          submitForm={submitForm} 
      />
    </main>
  );
}

export default BookingPage;