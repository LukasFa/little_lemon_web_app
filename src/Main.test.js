

// Local Mock API Functions 

const seededRandom = function (seed) {
    var m = 2**35 - 31;
    var a = 185852;
    var s = seed % m;
    return function () {
        return (s = s * a % m) / m;
    };
}

const fetchAPI = function(date) {
    let result = [];
    let random = seededRandom(date.getDate());

    for(let i = 17; i <= 23; i++) {
        if(random() < 0.5) {
            result.push(i + ':00');
        }
        if(random() < 0.5) {
            result.push(i + ':30');
        }
    }
    return result;
};


//  Reducer Helper Functions  (from Main.js)

const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0]; 
};

const initializeTimes = () => {
    try {
        const todayDate = getTodayDate(); 
        return fetchAPI(new Date(todayDate)); 
    } catch (error) {
        return ["17:00", "18:00", "19:00", "20:00"]; 
    }
};

const updateTimes = (state, action) => {
    if (action.type === 'UPDATE_TIMES' && action.payload) {
        const selectedDate = action.payload;
        try {
            return fetchAPI(new Date(selectedDate)); 
        } catch (error) {
            return state;
        }
    }
    return state; 
};


// UNIT TESTS 

// Test  initializeTimes 
test('initializeTimes returns a non-empty array of times from fetchAPI', () => {
    const result = initializeTimes();
    
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    expect(typeof result[0]).toBe('string');
});


//  Test  updateTimes
test('updateTimes returns a new set of times based on the dispatched date', () => {
    const stateBeforeUpdate = ["17:00"]; 
    
    //  an action that includes a specific date 
    const action = { type: 'UPDATE_TIMES', payload: '2025-11-20' }; 
    
    const newState = updateTimes(stateBeforeUpdate, action);
    
   
    // Check that function returned an array
    expect(Array.isArray(newState)).toBe(true);
    
    // Check that array is populated (i.e., fetchAPI ran successfully)
    expect(newState.length).toBeGreaterThan(0);
    
    // Since fetchAPI uses a seeded random based on the date, checking it's not the mock state proves the logic ran.
    expect(newState).not.toEqual(stateBeforeUpdate); 
});