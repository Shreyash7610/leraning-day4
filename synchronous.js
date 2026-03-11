// arrow function
const hello = () => { 
     console.log("hello");
}

// asynchronous: runs after 3 seconds
setTimeout(hello, 3000);

// synchronous: runs immediately
console.log("This runs first"); 

//output

//This runs first
//hello