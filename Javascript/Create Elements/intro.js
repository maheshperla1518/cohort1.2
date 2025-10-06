function fun1(){
    document.getElementById('btn').style.backgroundColor = "blueviolet"
    document.getElementById('heading').innerText = "Now you can Start Learning new Session";   
}

roll = ()=>{
    let dice = document.getElementById('dice');
    let random = Math.floor(Math.random()*6+1)
    let sound = document.getElementById('sound')
    sound.play();
    dice.classList.add('spin');
    setTimeout(() => {
        dice.classList.remove('spin');
        dice.innerText = random;
    }, 1000);
}


createBox = ()=>{
    let container = document.getElementById('box')
    let div = document.createElement('div');
    div.className = "cont"
    container.appendChild(div);
}


