updated = ()=>{
    let title = document.getElementById('heading');
    title.innerText = "You're Good to start the DOM! manuplations"
    let btn = document.getElementById("btn").style.display = "none"
}

function welcome(){
    let studentName = document.getElementById("input")
    let spanName = document.getElementById("spanName")
    spanName.innerText = studentName.value
    studentName.value = ""
    let btn = document.getElementById('btn2')
    btn.style.display = "none"
}

split = ()=>{
    let Amount = document.getElementById('amount')
    let Persons = document.getElementById('persons')
    let result = (Amount.value / Persons.value).toFixed(2)
    let afterSplit = document.getElementById('text');
    afterSplit.innerText = result;
    Amount.value =""
    Persons.value = ""
}

//Counter Application
let counter = 0;
let Result = document.getElementById("Result");
increment = ()=>{
    counter = counter+1
    Result.innerText = counter
}
decrement = ()=>{
    if(counter>0){
       counter = counter-1
       Result.innerText = counter
    }
}
reset = ()=>{
    counter = 0;
    Result.innerText = counter;
}



