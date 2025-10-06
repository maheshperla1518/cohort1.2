// let btn = document.getElementById('btn');

// test = ()=>{console.log('btn is clicked')}
// btn.addEventListener('click',test);

//direct way
// btn.addEventListener('click',function(){
//     console.log('button is Clicked');
// })

//or (preffered)
// btn.addEventListener('click',()=>{
//     console.log('button is Clicked');
// });



// let btn = document.getElementById('btn');
// // test = (event)=>{console.log(event.target.innerText+' is clicked')}
// btn.addEventListener('click',(event)=>{
//     //console.log(event);
//     //console.log(event.target); //get the innerHtml
//     console.log(event.target.innerText+" is Clicked");
// });



// //1. if we have multiple buttons and add event 
// let btns = document.querySelectorAll('button');
// btns.forEach((btn)=>{
//     btn.addEventListener('click',(e)=>{
//         //console.log(e.target.innerText);
//         let btn = e.target;
//         console.log(btn.innerText+" button is clicked");
//         btn.innerText = "clicked";
//         btn.setAttribute('disabled',true);
//     });
// })




// //onmouseover
// //mouseover
// let alert = document.querySelector('.alert');
// let box = document.querySelector('.box');
// box.addEventListener('mouseover',()=>{
//     console.log('youre inside the targeted element')
//     alert.innerText = "cursor is inside the box"
// });
// //onmouseout
// //mouseout
// box.addEventListener('mouseout',()=>{
//     console.log('youre outside')
//     alert.innerText = "cursor is outside the box"
// })


// //3.onchange(change)
// let inputs = document.querySelectorAll('input');
// inputs.forEach((input)=>{
//     input.addEventListener('change',(e)=>{
//         console.log(e.target.value);
//     })
// })


//4.onkeydown
//similar to onkeyup but(it works when user clicks the btn the fun triggered)

// //5.onkeyup 
// //task: on typing the text should display inside the div
// let input = document.querySelector('input');
// let context = document.querySelector('.context')
// input.addEventListener('keyup',()=>{
//     //console.log(input.value);
//     context.innerText = input.value
// });


// //build a page loader and it should disapper after page fully loaded
// let loader = document.querySelector('#loader')
//     loader.classList.remove('hidden');
//     loader.classList.add('page-loader');
// window.addEventListener('load',()=>{
//     loader.classList.remove('page-loader');
//     loader.classList.add('hidden');
// });


 
//scroll
let btn = document.querySelector('#btn');
window.addEventListener('scroll',()=>{
    if(window.scrollY>700){
        btn.classList.add('show');
        console.log('working')
    }
    else{
        btn.classList.remove('show');
    }
})



