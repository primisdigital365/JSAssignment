// Variable and function hoisting

// Variables declared with var are hoisted to the top.
// But only the declaration is hoisted, not the initialization.
// So before assignment, the value is undefined.

console.log(a); 
var a = 10;
console.log(a);

// Function Hoisting
// Function declarations are fully hoisted (both name + body)
// You can call them before declaration

greet();

function greet() {
    console.log("Hello!");
}

// difference between normal function and constructor function

// Constructor functions create objects using new, while normal functions perform operations or return values.

// Constructor
// A constructor is a function that is used to create objects.

// Constructor functions

// Syntax
// function Person(name, age) {
//     this.name = name;
//     this.age = age;
// }

function Person(name, age) {
    this.name = name;
    this.age = age;

    this.greet = function() {
        console.log("Hello, my name is " + this.name);
    };
}

const p1 = new Person("John", 25);
const p2 = new Person("Sam", 30);

p1.greet();
p2.greet();



// Assignment

// Create a User and Admin system

function user(name, email){
    this.name = name;
    this.email = email;

    this.displayuser = function(){
        console.log("this is a new user"+" "+this.name+"and email is"+" "+this.email)
    }
}

const u1 = new user("prashant","prashant@gmail.com")
u1.displayuser();

// -----------------------------------------------------------------------------------

function User1(username){
    this.username = username;

    this.login = function(){
        console.log(this.username+""+"logged in")
    }

    this.logout = function(){
        console.log(this.username+" "+"logged out")
    }
}

const us1 = new User1("prashant")
us1.login();
us1.logout();


function Admin(username){
    User1.call(this, username);
}

Admin.prototype = Object.create(User1.prototype);
Admin.prototype.constructor = Admin;

Admin.prototype.deleteuser = function(){
    console.log(this.username + " deleted user");
}

const admin1 = new Admin("admin");
const user2 = new User1("pratik");
admin1.deleteuser();



// -----------------------------------------------------------------------------------------------
// Create a Product constructor and extend it with a DiscountedProduct constructor using inheritance.


function Product(id, name, price){
    this.id = id;
    this.name = name;
    this.price = price;
}

function Discountproduct(id, name, price, discount){
    Product.call(this, id, name, price);
    this.discount = discount;

}

Discountproduct.prototype = Object.create(Product.prototype);
Discountproduct.prototype.constructor = Discountproduct;

// Add method
Discountproduct.prototype.showDiscount = function(){
    console.log(
        "The price of product discounted is " +
        this.discount + "% and the price is " + this.price
    );
};

// Create object
const discount = new Discountproduct(1000, "Product", 100, 20);

// Correct method call
discount.showDiscount();

// ---------------------------------------------------------------

function User(id, name, email){
    this.id = id;
    this.name = name;
    this.email = email;
}

function Admin(name){
    User.call(this, name);
}

Admin.prototype = Object.create(user.prototype);
Admin.prototype.constructor = Admin;

Admin.prototype.updateuser = function(){
    console.log(this.name+" "+"updated user")
}

const user1 = new Admin("pranav");
user1.updateuser();