
//Promises:-

// const demopromise1 = new Promise((resolve,reject)=>{
//     resolve(`task is completed`);
// });
// demopromise1.then((data)=>{
//     console.log(data);
// }).catch((data)=>{
//     console.log(data);
// })

// //if rejects
// const demopromise2 = new Promise((resolve,reject)=>{
//      reject(`task is not completed`);
// });
// demopromise2.then((data)=>{
//     console.log(data);
// }).catch((data)=>{
//     console.log(data);
// })


//Promise  way of fetchinng the data through API:-
// fetch('https://dummyjson.com/quotes').then((data)=>{
//     // console.log(data);
//     return data.json();
// }).then((data)=>{
//     console.log(data.quotes);
// });


//Async way of fetching the data through api:-

async function fetchdata(){
    let data = await fetch('https://dummyjson.com/quotes');
    //console.log(data);
    let response = await data.json();
    
    let quotes = response.quotes;
    // console.log(quotes);
    let random = Math.floor(Math.random()*quotes.length);
    let quote = quotes[random];
    // console.log(quote);
    document.querySelector('#quote').innerText = quote.quote
    document.querySelector('#author').innerText = quote.author
}
fetchdata();



