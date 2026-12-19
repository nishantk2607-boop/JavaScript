//1. for loop

// for(let i = 0; i < 5000; i++){
//     console.log("Nishant Kumar");
// }
// console.log("End of loop");
// let sum = 0;
// for(let i = 1; i <= 7; i++){
//     sum = sum + i; 
//     console.log("sum = ",sum);
// }
// console.log("sum = ", sum);
// console.log("End of loop");




//2. while loop

// let i = 1;
// while(i < 7){
//     console.log("i = ", i);
//     i++;
// }



// 3. Do while loop

// let i = 1;
// do{
//     console.log("hello");
//     i++;
// }
// while(i <= 5); 



//4. for-of loop

// let str = "Nishant Kumar";
// let size = 0;
// for(let i of str){
//     console.log("i = ", i);
//     size++;
// }
// console.log("size = ", size);



// 5. for-in loop

// let student = {
//     name : "Nishant Kumar",
//     age : 20,
//     cgpa : 8.4,
//     isPass : true,
// };

// for(let key in student){
//     console.log("key = ", key, ", value = ", student[key]);
// }




// practice question 1

// for(let i = 0; i <= 100; i++){
//     console.log("i = ", i);
// }
// console.log("end the loop");

// let count = 0;
// for(let i = 0; i <= 100; i++){
//     if(i % 2 == 0){
//         console.log("i = ", i);
//         count++;
//     }    
// }
// console.log("count = ", count);



// practice question 2

// let gameNum = 34;
// let userNum = prompt("Guess the game number ! ");
// while(gameNum != userNum){
//     userNum = prompt("you entered wrong number. guess again !");
// }
// console.log("Congratulation ! You entered correct number");



//  STRING  (IMMUTABLE)

// let str1 = "Nishant Kumar";
// let str2 = 'Nishant';
// console.log(str2);
// console.log(str1);



// TEMPLATE LITERALS  AND STRING INTERPOLATION!
// let obj = {
//     item : "Pen",
//     price : 10,
// };
// let result = `The cost of ${obj.item} is ${obj.price} rupees!`;
// console.log(result);
// console.log("The cost of ", obj.item, " is ", obj.price, " rupees!");




// USE OF \ FOR NEXTLINE

// console.log("Nishant \nKumar");
// // FOR SPACE B/W TWO STRING
// console.log("Nishant \tKumar");jhgfd



// let str = "        Nishant kumar";
// console.log(str.trim());  // remove whitespaces(starting space)! 



// practice question 1

let userName = prompt("Enter the Full Name");
console.log("@",userName,userName.length);  
console.log("@".concat(userName).concat(userName.length));