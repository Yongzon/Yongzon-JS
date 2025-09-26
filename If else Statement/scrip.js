let age;
document.getElementById("btnSubmit").onclick = function(){
    age = document.getElementById("mytext").value;
    
    if(age >= 18){
        console.log("You are an adult");
    }
}