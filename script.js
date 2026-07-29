let lengthSlider = document.getElementById("length");
let lenValue = document.getElementById("lenValue");

let history = [];


// Length update
lengthSlider.oninput = function(){

    lenValue.innerText = this.value;

}



// Generate Password

function generatePassword(){

    let length = document.getElementById("length").value;

    let upper = document.getElementById("upper").checked;
    let lower = document.getElementById("lower").checked;
    let number = document.getElementById("number").checked;
    let symbol = document.getElementById("symbol").checked;


    let chars="";


    if(upper)
        chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if(lower)
        chars += "abcdefghijklmnopqrstuvwxyz";

    if(number)
        chars += "0123456789";

    if(symbol)
        chars += "!@#$%^&*()_+";


    if(chars===""){

        alert("Please select password options");
        return;

    }



    let password="";


    for(let i=0;i<length;i++){

        let random =
        Math.floor(Math.random()*chars.length);

        password += chars[random];

    }



    document.getElementById("password").value=password;


    checkStrength(password);

    addHistory(password);

}




// Copy Password

function copyPassword(){

    let pass=document.getElementById("password");


    if(pass.value===""){

        alert("Generate password first");
        return;

    }


    navigator.clipboard.writeText(pass.value);


    alert("Password copied successfully!");

}



// Show Hide Password

function togglePassword(){

    let pass=document.getElementById("password");


    if(pass.type==="password"){

        pass.type="text";

    }

    else{

        pass.type="password";

    }

}



// Password Strength

function checkStrength(pass){


    let score=0;


    if(pass.length>=8)
        score+=25;


    if(pass.length>=12)
        score+=25;


    if(/[A-Z]/.test(pass))
        score+=15;


    if(/[0-9]/.test(pass))
        score+=15;


    if(/[!@#$%^&*()_+]/.test(pass))
        score+=20;



    document.getElementById("score").innerText =
    "Security Score: "+score+"/100";



    let strength="Weak";


    if(score>=50)
        strength="Medium";


    if(score>=80)
        strength="Strong";



    document.getElementById("strength").innerText =
    "Strength: "+strength;



    let bar=document.getElementById("strengthBar");


    bar.style.width=score+"%";


    if(score<50)
        bar.style.background="red";

    else if(score<80)
        bar.style.background="orange";

    else
        bar.style.background="green";


}



// Password History

function addHistory(password){


    history.unshift(password);


    if(history.length>5){

        history.pop();

    }


    displayHistory();

}




function displayHistory(){


    let box=document.getElementById("history");


    box.innerHTML="";


    history.forEach(function(item){


        let div=document.createElement("div");


        div.className="history-item";


        div.innerText=item;


        box.appendChild(div);


    });


}




function clearHistory(){


    history=[];

    document.getElementById("history").innerHTML="";


}



// Dark Mode

function darkMode(){

    document.body.classList.toggle("dark");

}