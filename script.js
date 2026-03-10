function openApp()
{
    document.getElementById("homePage").style.display="none";
    document.getElementById("mainApp").style.display="block";
}
/* Dark Mode */
function toggleMode(){
    document.body.classList.toggle("dark");
}
/* Grade Calculator */
function calculateGrade(){
    let name = document.getElementById("name").value;
    let marks = [
        Number(document.getElementById("m1").value),
        Number(document.getElementById("m2").value),
        Number(document.getElementById("m3").value),
        Number(document.getElementById("m4").value),
        Number(document.getElementById("m5").value)
    ];
    let total = 0;
    let subjectGrades = "";

    function getGrade(mark){
        if(mark >= 90) return ["A+","Aplus"];
        else if(mark >= 75) return ["A","A"];
        else if(mark >= 60) return ["B","B"];
        else if(mark >= 50) return ["C","C"];
        else return ["Fail","Fail"];
    }
    for(let i=0;i<marks.length;i++){
        total += marks[i];
        let gradeData = getGrade(marks[i]);
        subjectGrades += 
        "Subject "+(i+1)+": "+marks[i]+
        " - <span class='badge "+gradeData[1]+"'>"+gradeData[0]+"</span><br>";
    }
    let average = total / marks.length;
    let finalGrade = getGrade(average);
    document.getElementById("gradeResult").innerHTML =
    "Name: "+name+"<br><br>"+
    subjectGrades+
    "<br>Total: "+total+
    "<br>Average: "+average.toFixed(2)+
    "<br>Final Grade: <span class='badge "+finalGrade[1]+"'>"+finalGrade[0]+"</span>";
}
function resetGrade(){
    document.getElementById("name").value = "";
    document.getElementById("m1").value = "";
    document.getElementById("m2").value = "";
    document.getElementById("m3").value = "";
    document.getElementById("m4").value = "";
    document.getElementById("m5").value = "";
    document.getElementById("gradeResult").innerHTML = "";
}
function checkPalindrome(){
    let word = document.getElementById("word").value.toLowerCase();
    let reversed="";
    for(let i=word.length-1;i>=0;i--){
        reversed += word[i];
    }
    if(word === reversed){
        document.getElementById("palResult").innerText="Palindrome";
    }
    else{
        document.getElementById("palResult").innerText="Not Palindrome";
    }
}
function countChar(){
    let text = document.getElementById("word").value;
    document.getElementById("charCount").innerText=text.length;
}
function resetPalindrome(){
    document.getElementById("word").value="";
    document.getElementById("palResult").innerText="";
    document.getElementById("charCount").innerText="0";
}
/* Number Analyzer */
function analyzeNumber(){
    let num = Number(document.getElementById("number").value);
    let result="";

    if(num % 2 === 0){
        result+="Even ";
    }
    else{
        result+="Odd ";
    }

    if(num > 0){
        result+="and Positive";
    }
    else if(num < 0){
        result+="and Negative";
    }
    else{
        result+="and Zero";
    }
    document.getElementById("numResult").innerText=result;

    let loopText="";
    for(let i=1;i<=num;i++){
        loopText+=i+" ";
    }
    document.getElementById("loopResult").innerText=loopText;
}
function resetNumber(){
    document.getElementById("number").value="";
    document.getElementById("numResult").innerText="";
    document.getElementById("loopResult").innerText="";
}
/* Login */
let storedUser="admin";
let storedPass="123456";
function login(){
    let user=document.getElementById("loginUser").value;
    let pass=document.getElementById("loginPass").value;
    if(user===storedUser && pass===storedPass)
    {
        alert("Login Successful");
    }
    else{
        alert("Invalid Credentials");
    }
}
function resetLogin(){
    document.getElementById("loginUser").value="";
    document.getElementById("loginPass").value="";
}
