// Default Parameters//
function greet(name ="Everyone"){
    console.log("Hello" + name);
}
greet();
greet("AKHI");

// Return Statement//
function multiply(a,b){
    return a * b;
}
let result = multiply(21,7);
console.log(result);

// Types of Functions//
// Named Function//
function square(num){
    return num * num;
}
console.log(square(7));

// Anonymous Funcion//
let greet1 = function() {
    console.log("welcome");
};
greet1();

// Function Expression//
let div = function(a,b){
    return a % b;
};

console.log(div(210795,210694));

// Arrow Function//
const add = (a,b) => a+b;
console.log(add(108,1008));

// IIFE//
(function(){
    console.log("2026");
})();

// callback//

function sub(a, b, callback) {
    let result = a - b;
    callback(result);
}
function show(result) {
    console.log(result);
}
sub(21, 7, show);

// constructor//
function Person(name, age) {
  this.name = name;
  this.age = age;
}

let p1 = new Person("Akila", 30);
console.log(p1);

// Async function//

async function hello() {
  return "Hello";
}

hello().then(console.log);

// Generator//

function* fruits() {
    yield "Apple";
    yield "Banana";
    yield "Mango";
}

for (let fruit of fruits()) {
    console.log(fruit);
}

// Recursive function//

function factorial(n) {
  if(n === 1) return 1;
  return n * factorial(n-1);
}

console.log(factorial(5));

// Higher order function//
function greet() {
 return function(){

 }
}

greet()();

//Nested Function:is a function inside another function.

function showFruits() {
    let Fruits = ["PINEAPPLE", "Apple", "Mango"];

    function printFruits() {
        for (let color of Fruits) {
            console.log(color);
        }
    }
    printFruits();
}
showFruits();

//Pure function:Always returns the same output for the same input

function doubleChocolates(n) {
    return n * 2;
}
console.log(doubleChocolates(3)); 
console.log(doubleChocolates(3)); 

//default parameter function:-A Default Parameter Function is a function where

function giveChocolates(chocolates = 5) {
    console.log("You got " + chocolates + " chocolates");
}
giveChocolates(10);
giveChocolates();    

//A Rest Parameter Function allows a function

function sum(...numbers) {
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
}
console.log(sum(1, 2, 3));      
console.log(sum(5, 10, 15, 20));
