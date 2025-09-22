const click = document.getElementById("btn");
const AddedCookie = document.getElementById("cookieaddvalue");
const reset = document.getElementById("reset");
const levels = document.getElementById("level")

let cookies=0;




click.addEventListener("click" , function (e){
    
    AddedCookie.innerHTML = cookies = Number(cookies) + 1; 


    upgrade();


});

reset.addEventListener("click" , function (e){
    
    AddedCookie.innerHTML = cookies = Number(cookies) * 0; 




});

function upgrade() {
switch(cookies){
    case 100:
        alert("You reached Level 2!")
        cookies = Number(cookies) * 0
        Levels()
        
        break;
}


}



function Levels() {


    click.addEventListener("click" , function (e){
    
    AddedCookie.innerHTML = cookies = Number(cookies) + 1;





});
}  






