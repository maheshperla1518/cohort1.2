// localStorage.clear();


// let nameInput = document.querySelector('input');
// let btn = document.querySelector('.btn');
// let spanTag = document.querySelector('.spanTag')
// let form = document.querySelector('#welcomeForm');
// btn.addEventListener('click',()=>{
//     let name = nameInput.value;
//     //console.log(name);
//     localStorage.setItem('name',name);
//     checkdata()
// });
// checkdata = ()=>{
//     let userExists = "name" in localStorage;
//     //console.log(userExists);
//     if(userExists){
//         form.classList.add('hidden');
//         spanTag.innerText = localStorage.getItem('name');
//     }
// }
// checkdata();


//stire an object inside the Localstorage

let user = {
    name :  'mahesh',
    email : 'mahesh@gmail.com'
}

// localStorage.setItem('user',user); //wrong way
localStorage.setItem('key',JSON.stringify(user));

//Get the Object from localStorage:
// console.log(localStorage.getItem('key')); //wrong way
let localstoredObj = JSON.parse(localStorage.getItem('key'))
console.log(localstoredObj); //Right Way


// //Session Storage:
/////sessionStorage.clear();
// sessionStorage.setItem('key', "maheshperla");
// console.log(sessionStorage.getItem('key'));



///counter task using sessions storage

let Increment = document.querySelector('#increment');
let Decrement = document.querySelector('#decrement');
let counterDiv = document.querySelector('#counterDiv');

Increment.addEventListener('click',()=>{
    let counter = parseInt(sessionStorage.getItem('counter')) || 0;
    counter = counter+1
    //console.log(counter);
    sessionStorage.setItem('counter',counter); //now set the counter value
    updateValue();
})
Decrement.addEventListener('click',()=>{
    let counter = parseInt(sessionStorage.getItem('counter')) || 0;
    counter = counter-1
    //console.log(counter);
    sessionStorage.setItem('counter',counter); //now set the counter value
    updateValue();
})

function updateValue(){
    let counter = parseInt(sessionStorage.getItem('counter')) || 0;
    counterDiv.innerText = counter
}
updateValue();

