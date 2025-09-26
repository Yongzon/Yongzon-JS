let score;
document.getElementById("btnSubmit").onclick = function(){
    score = document.getElementById("mytext").value;
    
    if (score >= 90) {
        console.log("Excellent");
    } else if (score >= 80) {
        console.log("Good");
    } else if (score >= 70) {
        console.log("Fair");
    } else {
        console.log("Failed");
    }

}