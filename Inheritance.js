// Parent class
class Person {  
    constructor() { 
        this.species = "Homo sapiens"; // property of parent class
    }

    // method of parent class
    eat() { 
        console.log("eat"); 
    }

    work() { 
        console.log("do nothing"); 
    }
}

// Child class inherits from Person
class Engg extends Person { 
    // Overriding the work() method of parent class
      
    work() { 
        console.log("solve problems"); 
          // super.work();   // Call parent class work() method
    } 
   
}

// Create object of child class
let shObj = new Engg();

// Accessing properties and methods
console.log(shObj.species); // inherited property
shObj.eat();                // inherited method
shObj.work();               // overridden method

//output 

// Homo sapiens
// eat
// solve problems
