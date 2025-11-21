//Arithmetic operators
// let a = 5;
// let b = 2;
// //let c = a + b;
// console.log("a + b =", a + b);
// //console.log("a + b =", c);
// console.log("a - b =", a - b);
// console.log("a * b = ", a * b);
// console.log("a / b = ", a / b);
// console.log("a % b = ", a % b);
// console.log("a ** b = ", a ** b);//5^2

//Unary operator
// let a = 5;
// let b = 2;
// console.log("a = ", a, "b = ", b);
// a = a + 1;
// console.log("a = ", a);



//conditional statements
// let age = 16;
// if(age > 18){
//     console.log("you can vote");
// }
// if(age < 18){
//     console.log("you can not vote");
// }
 


//odd even
// let num = 10;
// if(num % 2 == 0){
//     console.log(num,"is even");
// }else{
//     console.log(num, "is odd");
// }


// let mode = "dark";
// if(mode == "dark"){
//     color ="black";
// }
// else if(mode == "light"){
//     color = "white"; 
// }
// else if (mode == "blue"){
//     color = "blue"
// }else {
//     color = "yellow";
// }
// console.log(color);



//Use of prompt

// let name = prompt("Hello");
// console.log(name);



// practice question ------>1



// let num = prompt("Enter a number");
// if(num % 5 == 0){
//     console.log(num, "is multiple of 5");
// }else{
//     console.log(num, "is not multiple of 5");
// }


//practice question ------>2




// let score = prompt("Enter a score");
// let Grade;
// if(score >= 80  &&  score <= 100){
//     console.log("Grade is A");
// }
// elseif(score >= 70  &&  score <= 89) {
//     console.log("Grade is B");
// }
// elseif(score >= 60  &&  score <= 69) {
//     console.log("Grade is C");
// }
// elseif(score >= 50  &&  score <= 59) {
//     console.log("Grade is D");
// }else{
//     console.log("Grade is F");
// }




//Loop examples


//Calculate sum of 1 to 5
// let sum = 0;
// for(let i = 1; i <= 5; i++){
//     sum = sum + i;
// }
// console.log("sum = ", sum);
// console.log("Loop has ended");


//For-of loop (used for array and string)
// let str = "PragyanParamita";
// for(let i of str){ //iterator ----> characters
//     console.log("i =", i)
// }


// let str = "JavaScript";
// let size = 0;
// for(let i of str){
//     console.log("i =", i);
//     size++
// }
// console.log("string size =", size);



//For in loop
// let student = {
//     name: "Rahul kumar",
//     age: 21,
//     cgpa: 8.5,
//     isPass: true,
// };
// for(let key in student){
//     console.log("key =", key, "value =", student[key]);
// }



//Strings
// let str = "Javascript";
// console.log(str[0]);



//Template Literals
// let specialString = 'This is template literals ${1 + 2 + 3}';
// console.log(specialString);



// Arrays
// let marks = [97, 85, 89, 90, 77];
// console.log(marks);
// console.log(marks.length);

//loop in array
 //let heros = ["ironman", "thor", "hulk", "shaktiman", "spider man"];
// for(let idx = 0; heros.length > idx; idx++){
//     console.log(heros[idx]);
// }

// for of loop
// for(let hero of heros){
//     console.log(hero);
// }



// Functions
// function myFunction() {
//     console.log("Welcome back to my youtube channel");
//     console.log("Here we are learning js");
// }

// myFunction();

// function ---> 2 numbers, sum
// let addData(num1, num2) {
//     console.log(num1 + num2);
// }
// addData(10, 20);

// arrowfunction


//  addDaletta= ()=> console.log("welcome")
// addData();

// let addData=(num1,num2)=> {
//     return num1*num2;
// }
// let output = addData(25, 99);
// console.log(output);


//callback function


// let displayData=(res)=>{  //callback function
//     return res;
// }


// let sumData = (num1, num2, result)=>{
//     return result(num1+num2)
// }
// let output = sumData(20,30,displayData);
// console.log(output);



// foreach() function
// let l=[10,20,30,40,50]
// l.forEach((v,i) =>{
//     console.log(v,i)
// })


//DOM......

