// asynFunction that returns a Promise
function asyncFunc1() { 
    return new Promise((resolve, reject) => { 
        // Asynchronous code: runs after 2 seconds
        setTimeout(() => { 
            console.log("Data 1"); // prints after 2 seconds
            resolve("Success");   // resolves the promise
        }, 2000);
    }); 
}

// Synchronous code: runs immediately
console.log("Fetching data 1...");

// Call the async function and handle the resolved value
asyncFunc1().then((result) => {
    console.log("Promise resolved with:", result); // runs after 2 seconds
}); 

//output 
// Fetching data 1...
// Data 1
// Promise resolved with: Success