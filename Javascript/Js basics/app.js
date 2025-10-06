
// let items = ['bread','butter','milk','meat'];
// console.log(items);
// //modify the array values
// items[0] = 'brown-bread'
// console.log(items);

// //add the new value to existing array
// items.push('chicken','fish');
// console.log(items);
// //delete the value from the array
// items.pop();
// items.pop();
// console.log(items);


// //splice:- it add and deletes the value/element at any particular index
// items.splice(0,1); //delete
// console.log(items);

// items.splice(1,0,'apple');
// console.log(items);

// items.splice(1,1,'banana');
// console.log(items);


// let user = {
//     name: "mahesh",
//     age: 28,
//     email: 'mahesh786386@gmail.com',
//     hobbies: ['cooking', 'teaching', 'gamming']
// }
// console.log(user);
// console.log(user.name);
// //add new property
//  user.phone = 4866955656;
//  //delete a property
//  delete user.age
// console.log(user)

//add value to a specific prop
//  user.hobbies.splice(0,0,'drinking');



//array of objects

let students = [
    {name:'hari',id:56,email:'hari@gmailcom'},
    {name:'sai',id:33,email:'sai@gmailcom'},
    {name:'prakash',id:27,email:'prakash@gmailcom'},
    {name:'mahesh',id:18,email:'mahesh@gmailcom'},
    {name:'mainikar',id:11,email:'manikar@gmailcom'},
    {name:'hitrik',id:7,email:'hitrick@gmailcom'},
    {name:'keerthy',id:19,email:'keerthy@gmailcom'},
    {name:'suriya',id:40,email:'suriya@gmailcom'},
    {name:'vijay',id:25,email:'vijay@gmailcom'},
    {name:'ravi',id:6,email:'ravi@gmailcom'},
]
console.log(students);
//print the first studnet name
console.log(students[0].name);

//print the random person name each time
var randomPerson = Math.floor(Math.random()*students.length);
// console.log(randomPerson);
console.log(students[randomPerson].name);

//conditionals
// let age = 16
// if('jshkljijnj.k'){  //(age>=18)
//     console.log("you can vote");
// }
// else{
//     console.log("can not vote");
// }

// //1
// let num = 11
// if(num%2==0){
//     console.log("even")
// }
// else{
//     console.log('odd')
// }

// //2
// let user = 16
// if(age>=14 && age<=16){
//     console.log("Junior level");
// }
// if(age>=17 && age<=24){
//     console.log("Senior level");
// }
// else{
//     console.log('not eligible')
// }

//ternary operators
true ? console.log("hello") : console.log("Bye!");


let age = 12
age >= 18 ? console.log('can vote') : console.log('can not vote')


