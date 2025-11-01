

import React, { useState } from 'react'; 

function BookingForm(props) { 
  
  // Local state for form fields
  const [date, setDate] = useState("");
  const [time, setTime] = useState(props.availableTimes[0] || "17:00"); 
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState("Birthday"); 

  // State for validation errors
  const [dateError, setDateError] = useState(false);
  const [guestsError, setGuestsError] = useState(false);


  //  Validation Functions 

  // Check if the date is valid 
  const isDateValid = (dateString) => {
    if (!dateString) return false;

    const selectedDate = new Date(dateString);
    const today = new Date();
    
    today.setHours(0, 0, 0, 0); 
    
    return selectedDate >= today;
  };

  // Check if guests count is valid (1 to 10)
  const isGuestsValid = (num) => {
    const guestCount = parseInt(num);
    return guestCount >= 1 && guestCount <= 10;
  };

  // check if the entire form is ready for submission
  const isFormValid = () => {
    const dateValid = isDateValid(date);
    const guestsValid = isGuestsValid(guests);
    const timeValid = !!time; 
    const occasionValid = !!occasion; 

    return dateValid && guestsValid && timeValid && occasionValid;
  };

  // Event Handlers 

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isFormValid()) {
        props.submitForm({
            date,
            time,
            guests: parseInt(guests), 
            occasion,
        });
    } else {
        setDateError(!isDateValid(date));
        setGuestsError(!isGuestsValid(guests));
        console.log("Form is invalid. Submission blocked.");
    }
  };

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    setDate(newDate);
    
    const valid = isDateValid(newDate);
    setDateError(!valid);
    
    if (valid) {
        props.dispatch({ type: 'UPDATE_TIMES', payload: newDate }); 
    }
  };

  const handleGuestsChange = (e) => {
    const newGuests = e.target.value;
    setGuests(newGuests);
    setGuestsError(!isGuestsValid(newGuests));
  };


  return (
    
    <form className="booking-form" onSubmit={handleSubmit} style={{display: 'grid', maxWidth: '300px', gap: '20px'}}>
      
      
      <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
        <legend style={{ fontSize: '1.5em', marginBottom: '15px' }}>Reservation Details</legend>

       
        <div style={{ display: 'grid', gap: '5px' }}>
          <label htmlFor="res-date">Choose date</label>
          <input 
            type="date" 
            id="res-date" 
            value={date} 
            onChange={handleDateChange} 
            required
            aria-invalid={dateError ? "true" : "false"}
            className={dateError ? 'input-error' : ''}
          />
          {dateError && <p className="error-message" style={{ color: 'red', margin: 0 }}>Please choose a future date.</p>}
        </div>


       
        <div style={{ display: 'grid', gap: '5px' }}>
          <label htmlFor="res-time">Choose time</label>
          <select 
            id="res-time"
            value={time} 
            onChange={(e) => setTime(e.target.value)} 
            required
          >
            {props.availableTimes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        
        <div style={{ display: 'grid', gap: '5px' }}>
          <label htmlFor="guests">Number of guests</label>
          <input 
            type="number" 
            placeholder="1" 
            min="1" 
            max="10" 
            id="guests"
            value={guests} 
            onChange={handleGuestsChange} 
            required
            aria-invalid={guestsError ? "true" : "false"}
            className={guestsError ? 'input-error' : ''}
          />
          {guestsError && <p className="error-message" style={{ color: 'red', margin: 0 }}>Guests must be between 1 and 10.</p>}
        </div>

        
        <div style={{ display: 'grid', gap: '5px' }}>
          <label htmlFor="occasion">Occasion</label>
          <select 
            id="occasion"
            value={occasion} 
            onChange={(e) => setOccasion(e.target.value)} 
            required
          >
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Engagement</option> 
          </select>
        </div>
      </fieldset>
      
      
      <input 
        type="submit" 
        value="Make Your reservation" 
        disabled={!isFormValid()} 
        aria-label="On Click" 
      />
    </form>
  );
}

export default BookingForm;