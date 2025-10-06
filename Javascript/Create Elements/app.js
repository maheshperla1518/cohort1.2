let usersContainer = document.querySelector('#usersContainer');
let alert = document.getElementById('alert');
renderUsers = ()=>{
    usersContainer.innerHTML = ""
    users.forEach((user)=>{
    let div = document.createElement('div');
    let name = document.createElement('p');
    let email = document.createElement('p');
    div.classList.add('user');
    name.innerText = user.name;
    email.innerText = user.email;
    usersContainer.appendChild(div);
    div.appendChild(name);
    div.appendChild(email);
    })
    console.log(usersContainer);
}
checkUser = (email)=>{
    let user = users.filter((user)=>{
        return user.email == email;
    });
    return user.length>0 ? true : false;
}
alertpop = ()=>{
    setTimeout(()=>{
        alert.classList.remove('sucess', 'danger');
    },2000)
}

let users = [];
addUser = ()=>{
    let name = document.querySelector('#name');
    let email = document.querySelector('#email');
    let user = {
        name : name.value,
        email : email.value,
    }
    let doesUserExists = checkUser(email.value);
    if(doesUserExists == false){
        users.push(user);
        alert.classList.add('sucess');
        alert.innerText = "Email is Sucessfully Added"
        alertpop();
    }
    else{
        alert.classList.add('danger');
        alert.innerText = "Email is Already Exists"
        alertpop(); 
    }
    renderUsers();
}


// delete the content on click on delete button


