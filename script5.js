// 1.FXN AND METHODS 

// console.log("abc".toUpperCase());
// function myFunction(){
//     console.log("Hello! My name is Nishant KUmar");
//     console.log("Welcome to India!");
// }
// myFunction();

// function myFunction(msg , n){  // parameter
//     console.log(msg, n);
// }
// myFunction("Hello World", 5); // argument


// function sum(a, b){
//     let sum = a + b;
//     console.log("sum = ", sum);
// }
// sum(2,5);


// 2. ARROW FXN

// const arrowMul = (a, b) =>{
//     console.log("multiply = ",a * b);
// };
// arrowMul(8,6);



// practice question 1
// let count = 0;
// function Function(str){
//     for(let i = 0; i < str.length; i++){
//         if(str[i] == 'a' || str[i] == 'e' || str[i] == 'i' || str[i] == 'o' || str[i] == 'u'){
//             count++;
//         }
//     }
//     console.log("No. of vowel in string ",str , "are ",count);
// }
// Function("narendramodi");


// practice question 2

// let count = 0;
// const arrowFunction = (str) =>{
//     for(let i = 0; i < str.length; i++){
//         if(str[i] == 'a' || str[i] == 'e' || str[i] == 'i' || str[i] == 'o' || str[i] == 'u'){
//             count++;
//         }
//     }
//     console.log("No. of vowel in string ",str , "are ",count);
// }

// arrowFunction("javascriptcoding");



// 3. arr.forEach   LOOP IN ARRAYS

// let arr = ["pune", "mumbai", "delhi"];

// arr.forEach(function printVal(val){
//     console.log(val);
// });

// arr.forEach((val, idx) =>{
//     console.log(val, idx);
// });

// practice question 3
// let arr = [1, 2, 3, 4];
// arr.forEach((val) =>{
//     console.log(val * val);
// });


// 4. MAP

// let arr = [1,2,3,5,6];

// let newArr = arr.map((val) =>{
//     return val*2;
// });
// console.log(newArr);


// 5. arr.filter

// let arr = [1,2,3,4,5,6,7,8,9,10, 45,34,78];

// let newArr = arr.filter((val) =>{
//     return val % 2 == 0;   // condition
// });
// console.log(newArr);



// 6. REDUCE
// let arr = [1,2,3,5,6];
// let output = arr.reduce((res, curr) =>{
//     return res + curr;
// });
// console.log("sum = ",output);


// PRACTICE QUESTION 4
// let arr = [87, 93, 64, 99, 86, 95];
// console.log(arr);
// let output = arr.filter((val) =>{
//     return  val > 90;
// });
// console.log(output);


// PRACTICE QUESTION 4

let n = prompt("Enter a number : ");
let arr = [];
for(let i = 1; i < n; i++){
    arr[i-1] = i;    
}
console.log(arr);
let sum  = arr.reduce((res, curr) =>{
    return res + curr;
});
console.log("sum = ", sum);
 let mul = arr.reduce((res, curr) =>{
    return res * curr;
 });
 console.log("multiply = ", mul);