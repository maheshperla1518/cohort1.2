// function grinder(a) {
//   console.log("grinding...",a);
// }
// grinder("tamotos");

//return
//return should use at end of the function and anything written after the return that cannot be executed
function calcSalary(name, salary) {
  let tax = salary * 0.1;
  let inhand = salary - tax;
  return inhand;
}
let res = calcSalary("mahesh", 15000);
console.log(res);
// console.log(calcSalary('mahesh',12000));

//OR
function calSalary(name, salary) {
  let tax = salary * 0.1;
  let inhand = salary - tax;
  console.log(name, inhand);
}
calSalary("mahesh", 12000);



// demo = (n)=>{return n*n*n}
// console.log(demo(4));

// demo=x=>x*x
// console.log(demo(2));

// //sum of the numbers using arrow funnctions
// sum = (a,b)=>a+b
// console.log(sum(2,7));


sum = (a,b)=>{
    var result = a+b;
    return result
}
var ress = sum(2,50);
console.log(ress);

//loop:- Anything that repeats 

// for(i=0;i<5;i++){
//     console.log(i);
// }

let students = [
    {name:'hari',age:56,email:'hari@gmailcom'},
    {name:'sai',age:33,email:'sai@gmailcom'},
    {name:'prakash',age:27,email:'prakash@gmailcom'},
    {name:'mahesh',age:18,email:'mahesh@gmailcom'},
    {name:'mainikar',age:11,email:'manikar@gmailcom'},
    {name:'hitrik',age:7,email:'hitrick@gmailcom'},
    {name:'keerthy',age:19,email:'keerthy@gmailcom'},
    {name:'suriya',age:40,email:'suriya@gmailcom'},
    {name:'vijay',age:25,email:'vijay@gmailcom'},
    {name:'ravi',age:6,email:'ravi@gmailcom'},
]
// console.log(students);
// console.log(students[0].name)
// console.log(students[1].name)
// console.log(students[2].name)
// console.log(students[3].name)
// console.log(students[4].name)

for(i=0;i<students.length;i++){
    // console.log(students[i].name)
    if(students[i].age >= 18){
        console.log(students[i].name)
    }
}


//foreach loop:-for each element in the arry. it works only for array

let arr = [1,2,3,4,5,6,7,8,9]
arr.forEach(element => {
    console.log(element*element)
});

students.forEach((ele)=>{
    console.log(ele);
})



