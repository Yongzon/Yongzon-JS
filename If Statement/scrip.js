let num;
document.getElementById("btnSubmit").onclick = function(){
    num = document.getElementById("mytext").value;
    
    if(num % 2 === 0){
        console.log("The number is even");
    }else{
        console.log("The number is odd");
    }
}