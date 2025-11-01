

import React, { useReducer } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { fetchAPI, submitAPI } from './api'; // local API

// Import components
import Homepage from './Homepage'; 
import BookingPage from './BookingPage'; 
import ConfirmedBooking from './ConfirmedBooking'; 

//  Reducer and API Helper Functions 

const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0]; 
};

const initializeTimes = () => {
    try {
        const todayDate = getTodayDate(); 
        return fetchAPI(new Date(todayDate)); //  imported fetchAPI
    } catch (error) {
        console.error("Error fetching initial times from API:", error);
        return ["17:00", "18:00", "19:00", "20:00"]; 
    }
};

const updateTimes = (state, action) => {
    if (action.type === 'UPDATE_TIMES' && action.payload) {
        const selectedDate = action.payload;
        try {
            return fetchAPI(new Date(selectedDate)); // imported fetchAPI
        } catch (error) {
            console.error(`Error fetching times for ${selectedDate}:`, error);
            return state;
        }
    }
    return state; 
};

//  Main Component 

function Main() {
    const navigate = useNavigate();
    const [availableTimes, dispatch] = useReducer(updateTimes, initializeTimes()); 

    const submitForm = (formData) => {
        try {
            const result = submitAPI(formData); //  imported submitAPI

            if (result) {
                navigate("/confirmed");
            } else {
                alert("Reservation submission failed. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting form data:", error);
            alert("An error occurred during reservation. Please check your network.");
        }
    };


    return (
        <main>
            <Routes>
               
                <Route path="/" element={<Homepage />}></Route>
                
                
                <Route 
                    path="/reservations" 
                    element={
                        <BookingPage 
                            availableTimes={availableTimes}
                            dispatch={dispatch} 
                            submitForm={submitForm} 
                        />
                    }>
                </Route> 
                
               
                <Route path="/confirmed" element={<ConfirmedBooking />} />
                
               
                <Route path="/about" element={<h1>About Page Content</h1>}></Route>
                <Route path="/menu" element={<h1>Menu Page Content</h1>}></Route>
                <Route path="/order-online" element={<h1>Order Online Page Content</h1>}></Route>
                <Route path="/login" element={<h1>Login Page Content</h1>}></Route>
            </Routes>
        </main>
    );
}

export default Main;