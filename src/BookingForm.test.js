

import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from './BookingForm';



// Mock props needed for rendering the BookingForm
const mockProps = {
    availableTimes: ["17:00", "18:00"],
    dispatch: jest.fn(),
    submitForm: jest.fn(),
};

// Helper function to get a past date string
const getPastDate = () => {
    const today = new Date();
    today.setDate(today.getDate() - 1); 
    return today.toISOString().split('T')[0];
};

// Helper function to get a future date string
const getFutureDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1); 
    return today.toISOString().split('T')[0];
};


//  Tests,  HTML5 Validation Attributes 

test('Date input field has required attribute', () => {
    render(<BookingForm {...mockProps} />);
    expect(screen.getByLabelText("Choose date")).toHaveAttribute('required');
});

test('Time select field has required attribute', () => {
    render(<BookingForm {...mockProps} />);
    expect(screen.getByLabelText("Choose time")).toHaveAttribute('required');
});

test('Guests input field has required, min, and max attributes', () => {
    render(<BookingForm {...mockProps} />);
    const guestsInput = screen.getByLabelText("Number of guests");
    
    expect(guestsInput).toHaveAttribute('required');
    expect(guestsInput).toHaveAttribute('min', '1');
    expect(guestsInput).toHaveAttribute('max', '10');
});

test('Occasion select field has required attribute', () => {
    render(<BookingForm {...mockProps} />);
    expect(screen.getByLabelText("Occasion")).toHaveAttribute('required');
});


// Tests, React Validation Logic 

//  Invalid State  (Date in the Past)
test('Submit button is disabled and error shown for a past date', () => {
    render(<BookingForm {...mockProps} />);
    const submitButton = screen.getByRole('button', { name: /Make Your reservation/i });
    const dateInput = screen.getByLabelText("Choose date");
    
    //   selecting  past date
    fireEvent.change(dateInput, { target: { value: getPastDate() } });

    //   error message  visible
    expect(screen.getByText("Please choose a future date.")).toBeInTheDocument();
    
    //  button is disabled
    expect(submitButton).toBeDisabled();
});

// Invalid State  (Guests count lower than 1 or above 10)
test('Submit button is disabled and error shown for more than 10 guests', () => {
    render(<BookingForm {...mockProps} />);
    const submitButton = screen.getByRole('button', { name: /Make Your reservation/i });
    const guestsInput = screen.getByLabelText("Number of guests");

    //  Simulate entering 11 guests
    fireEvent.change(guestsInput, { target: { value: '11' } });

    //  error message is visible
    expect(screen.getByText("Guests must be between 1 and 10.")).toBeInTheDocument();

    //  button is disabled
    expect(submitButton).toBeDisabled();
});

// Full Valid Form 
test('Submit button is enabled when all fields are valid', () => {
    render(<BookingForm {...mockProps} />);
    const guestsInput = screen.getByLabelText("Number of guests");
    const dateInput = screen.getByLabelText("Choose date"); 
    const submitButton = screen.getByRole('button', { name: /Make Your reservation/i });

    //  setting a VALID FUTURE DATE
    fireEvent.change(dateInput, { target: { value: getFutureDate() } }); 

    // setting a VALID GUEST COUNT (5)
    fireEvent.change(guestsInput, { target: { value: '5' } });

    // button is ENABLED
    expect(submitButton).not.toBeDisabled();
});