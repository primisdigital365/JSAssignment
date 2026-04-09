// global scope
let a =1;
const b = 33;
var c =100;

console.log(a,b,c);

// function  scope()

function functionscope(){
    let a =1;
    const b = 33;
    var c =100;
    console.log(a,b,c);
}
functionscope();


// Build a Counter Application using closures

function createCounter1(){
    let count = 0;
    function increment(){
        count++;
        console.log(count);
        console.log(count);
        console.log(count);
        console.log(count);
        console.log(count);
    }
    return increment;
}
let counter1 = createCounter1();
counter1();


// Function to create a counter
function createCounter() {

    // Private variable (cannot be accessed directly from outside)
    let counter = 0; 

    // Function to increase the counter value
    function increment() {
        counter++; // Increase counter by 1
    }

    // Function to get the current counter value
    function getCounterValue() {
        return counter; // Return current value of counter
    }

    // Return both functions as an object
    return {
        increment,        // Reference to increment function
        getCounterValue   // Reference to getCounterValue function
    };
}

// Create a new counter instance
const myCounter = createCounter();

// Call increment function (counter becomes 1)
myCounter.increment();

// Call increment function again (counter becomes 2)
myCounter.increment();

// Print the current counter value (Output: 2)
console.log(myCounter.getCounterValue());
