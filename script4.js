// ARRAYS   (MUTABLE)

// let marks = [23, 67, 44, 98, 66,87,94];
// console.log(marks);
// console.log(marks.length);

// let god = ["ram", "shiva", "vishnau", "brahma", "ganesh", "kartik", "maa kali"];
// for(let i = 0; i < god.length; i++){
//     console.log(god[i]);
// }
// for(let i of god){
//     console.log(i);
// }
// for(let i in god){
//     console.log(god[i].toUpperCase());
// }
// console.log(god);



//  PRACTICE QUESTUON 1

// let arr = [85, 97, 44,37, 76, 60];
// let sum = 0;
// let n = arr.length;
// for(let i = 0; i < n; i++){
//     sum += arr[i];
// }
// console.log("sum = ", sum);
// let result = sum / n;
// console.log("Average = ", result);



//  PRACTICE QUESTUON 2
// let prices = [250, 645, 300, 900, 50];
// let result = 0;
// for(let i = 0; i < prices.length; i++){
//     result = prices[i] - (prices[i] * 10) / 100;
//     console.log(`value after offer = ${result}`);
// }


//  PRACTICE QUESTUON 3

let arr = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
for(let i = 0; i < arr.length; i++){
    console.log("companies = ", arr[i]);
}

// part a

// console.log(arr.shift());
// console.log(arr);

// part b
// console.log(arr.splice(2, 1, "Ola"));
// console.log(arr);

// part c
console.log(arr.push("Amazon"))
console.log(arr);