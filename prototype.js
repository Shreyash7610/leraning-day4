

// Creating an object
const student = { 
    
    // Student name
    fullName: "shreyash",

    // Student marks
    marks: 85,

    // Method to print marks
    printMarks: function () { 
        
         // 'this' keyword refers to the current object (student)
        console.log("marks =", this.marks);
    }
};

// Calling the method
student.printMarks(); 
// output 
// marks = 85