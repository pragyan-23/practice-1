//practice qn---->1


// let score = prompt("Enter your score");
// let grade;
// if(score >= 90  &&  score <= 100){
//     console.log("grade = A");
// }else if(score >= 80  &&  score <= 89){
//     console.log("grade = B");
// }else if(score >= 70  &&  score <= 79){
//     console.log("grade = C");
// }else if(score >= 60  &&  score <= 69){
//     console.log("grade = D");
// }else if(score >= 50  &&  score <= 59){
//     console.log("grade = E");
// }else{
//     console.log("grade = F");
// }


// //practice qn---->2



// // let age = prompt("Enter your age");
// // if(age > 0  &&  age <= 2){
// //     console.log("Infant");
// // }else if(age >= 6  &&  age <= 12){
// //     console.log("Child");
// // }else if(age >= 13  &&  age <= 17){
// //     console.log("Teenager");
// // }else{
// //     console.log("Adult");
// // 



// //practice qn---->3
// // let age = prompt("Enter your age");
// // if(age >= 18){
// //     console.log("The person is eligible for voting");
// // }else{
// //     console.log("The person is not eligible for voting");
// // }



// //practice qn---->4
// // let userCh = prompt("Enter the value:");
// // switch (userCh) {
// //     case 'red':
// //         console.log("Stop! The light is red");
// //         break;
// //     case 'yellow':
// //         console.log("Get ready to stop! The light is about to turn red");
// //         break;
// //     case 'green':
// //         console.log("Go! The light is green");
// //         break;
// //     default:
// //         console.log("Invalid input.")
// //         break;
// // }


// //practice qn---->5
// // for(let num = 0; num <= 100; num++){
// //     if(num % 2 === 0){
// //         console.log("num =", num);
// //     }
// // }


 //practice qn--->6
// let gameNum = 25;
// let userNum = prompt("Guess the game number");
// while(userNum != gameNum){
//     userNum = prompt("You entered wrong number. Guess again");
// }
// console.log("Congratulations, you entered the right number");




//practice qn---->7
// let marks = [85, 97, 44, 37, 76, 60];
// let sum = 0;
// for(let val of marks){
//     sum += val;
// }
// let avg = sum / marks.length;
// console.log(sum);
// console.log("avg marks of the class =", avg);



//practice qn---->8
// let items = [250, 645, 300, 900, 50];
// for(let i = 0; i < items.length; i++){
//     let offer = items[i] / 10;
//     items[i] -= offer;
// }
// console.log(items);


//practice qn---->9
// let a = "Pragyan";
// let b = 23;
// console.log(a + b);
// console.log(typeof(a + b));


// practice qn---->10
// function  countVowels(str){
//     let count = 0;
//     for(const char of str){
//         if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u"){
//             count++;
//         }
//     }
//     console.log(count);
// }



//practice qn--->11
// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText = h2.innerText + "from Apna College students";



//practice qn--->12
// let divs = document.querySelectorAll(".box");
// console.log(divs[0]);


// practice qn--->13
// let newBtn = document.createElement("button");
// newBtn.innerText = "click me";
// newBtn.style.color = "white";
// newBtn.style.backgroundColor = "red";
// document.querySelector("body").prepend(newBtn);


//practice qn--->14
// let para = document.querySelector("p")


//practice qn---->15