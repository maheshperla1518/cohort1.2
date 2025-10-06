//find the squares of the each array elt
let arr1 = [1,2,5,4,7,8,11,56];

// let allSqrs = []
// for(let i=0;i<arr1.length;i++){
//     //console.log(arr1[i]*arr1[i]);
//     let sqr = arr1[i]*arr1[i];
//     allSqrs.push(sqr);
// }
// console.log(allSqrs);


//modern way es-6(array mapping)

// let sqrs = arr1.map(function(ele){
//     return ele*ele
// });
// console.log(sqrs);

// let result = arr1.map(n=> n*n); //implict returns in arrow function
// console.log(result);


let squares = arr1.map((n)=>{
    return n*n
})
console.log(squares);

let res = squares.forEach((ele)=>{
    ele
})
console.log(res);


const users = [
    {
      firstName: "Aarav",
      lastName: "Patel",    
      email: "aarav.patel@example.com",
      gender: "Male",
      salary: 50000,
      age: 28
    },
    {
      firstName: "Neha",
      lastName: "Sharma",
      email: "neha.sharma@example.com",
      gender: "Female",
      salary: 55000,
      age: 32
    },
    {
      firstName: "Vikram",
      lastName: "Singh",
      email: "vikram.singh@example.com",
      gender: "Male",
      salary: 60000,
      age: 35
    },
    {
      firstName: "Priya",
      lastName: "Gupta",
      email: "priya.gupta@example.com",
      gender: "Female",
      salary: 48000,
      age: 25
    },
    {
      firstName: "Rahul",
      lastName: "Sharma",
      email: "rahul.sharma@example.com",
      gender: "Male",
      salary: 52000,
      age: 30
    },
    {
      firstName: "Ananya",
      lastName: "Das",
      email: "ananya.das@example.com",
      gender: "Female",
      salary: 51000,
      age: 29
    },
    {
      firstName: "Aditya",
      lastName: "Mishra",
      email: "aditya.mishra@example.com",
      gender: "Male",
      salary: 58000,
      age: 33
    },
    {
      firstName: "Shreya",
      lastName: "Patel",
      email: "shreya.patel@example.com",
      gender: "Female",
      salary: 49000,
      age: 27
    },
    {
      firstName: "Arjun",
      lastName: "Kumar",
      email: "arjun.kumar@example.com",
      gender: "Male",
      salary: 54000,
      age: 31
    },
    {
      firstName: "Isha",
      lastName: "Singh",
      email: "isha.singh@example.com",
      gender: "Female",
      salary: 57000,
      age: 34
    }
  ];

  console.log(users);

let names = users.map((ele)=>ele.firstName+" "+ele.lastName);
console.log(names);

//Filter:- use to filter the array
let greaterthan5 = arr1.filter((x)=>x>=5);
console.log(greaterthan5);

let arr2 = [1,2,3,4,5,6,7,8,9];
//print odd and even numbers

let evens = arr2.filter((n)=>n%2==0);
console.log(evens);
let odds = arr2.filter((n)=>n%2==1);
console.log(odds);

//to go inside the array: use for each
// arr2.forEach((n)=>{
//     console.log(n);
// });


//Chaining: combining the map,filter,etc as a set

let males = users.filter((ele)=>ele.gender=="Male").map((user)=>user.firstName+" "+user.lastName);
console.log(males);

let Females = users.filter((ele)=>ele.gender=="Female").map((user)=>user.firstName+" "+user.lastName);
console.log(Females);

//print females whose salary is >50,000/-
let above50k = users.filter(ele=>ele.gender=="Female").filter(user=>user.salary>=50000).map(user=>user.firstName+" "+user.lastName);
console.log(above50k);



