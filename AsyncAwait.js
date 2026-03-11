// Function that returns a Promise
function api() { 
    return new Promise((resolve, reject) => { 
        // asynchronous task simulating API call
        setTimeout(() => { 
            console.log("Weather data"); // prints after 2 seconds
            resolve(200);                // resolves promise with status 200
        }, 2000);
    });
}

// Async function to call the API
async function getWeatherData() { 
    await api(); // waits for the promise to resolve before continuing
    console.log("API call completed"); // runs after api() finishes
}

// Call the async function
getWeatherData();

// Synchronous code runs immediately
console.log("Fetching weather..."); 

//output 
// Fetching weather...
// Weather data
// API call completed