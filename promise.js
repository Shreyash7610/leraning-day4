 
 let promise = new Promise((resolve, reject) => { 
    console.log("I am a promise"); //  runs immediately
    resolve(123); // resolves the promise with value 123
}); 
// handle result
promise.then((value) => {
    console.log(value);
});
