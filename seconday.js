// 1. Map()
// map() is used to transform each element of an array.
// It returns a new array (same length as original).
// It does not modify the original array.

// syntax
// array.map((value, index, array) => {
//     return newValue;
// });

let arr = [23,34,54]
arr.map((index)=>{
    console.log(index)
    return index + 1;
})
console.log(arr)


// 2. filter()
// filter() is used to select elements based on a condition.
// Returns a new array with only matching elements.
// Length may be smaller or equal

// Syntax
// array.filter((value, index, array) => {
//     return condition;
// });

let arr2 = [23,32,43,6,75,7,85,0]
let a2 = arr2.filter((value)=>{
    return value < 12;
})
console.log(a2)

// 3. reduce()
// reduce() is used to convert an array into a single value.
// It uses an accumulator to store the result.
// Most powerful method

// syntax
// array.reduce((accumulator, currentValue) => {
//     return updatedValue;
// }, initialValue);

let arr3 = [23,32,43,6,75,7,85,0]
let a3 = arr3.reduce((h1,h2)=>{
    return h1 + h2
}, []);
console.log(a3)

// 4. find()
// find() returns first element that matches condition.
// If not found → returns undefined.

// syntax
// array.find((value, index, array) => {
//     return condition;
// });

let numbers = [5, 10, 15, 20];

let result = numbers.find(num => num > 10);

console.log(result);



// Pure Functions
// A pure function depends only on its inputs and returns a predictable output without changing anything outside the function.

function add(a, b) {
    return a + b;
}

console.log(add(2, 3));


// Assignment

// Create a Product Data Processor
 function products(id, name, price){
        return{ id, name, price }
 }

//  Create a list of product objects

 let productlist = [
    products(1, "laptops", 10000),
    products(2, "mobile", 30000),
    products(3, "headphones", 500)
 ]

 console.log(productlist)

//  Use map() to display product names

let productName = productlist.map((product) =>{
    console.log(product.name)
})

// Use filter() to show products above a certain price

let aboveprice = productlist.filter((product)=>{
    return product.price > 5000;
})
console.log(aboveprice)

// Use reduce() to calculate total price

let totalprice = productlist.reduce((total, product)=>{
    return total + product.price;
})
console.log(totalprice)


// Use find() to search for a product
let findProduct = productlist.find((product) => {
    return product.id === 1;
});
console.log(findProduct);