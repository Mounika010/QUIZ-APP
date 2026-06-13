const questions = [
{
q: "What does HTML stand for?",
options: ["Hyper Text Markup Language", "High Text Machine Language", "Home Tool Markup Language", "None"],
answer: 0
},
{
q: "Which language is used for styling web pages?",
options: ["HTML", "CSS", "Java", "Python"],
answer: 1
},
{
q: "Which is used for interactivity in websites?",
options: ["CSS", "HTML", "JavaScript", "C++"],
answer: 2
}
];

let current = 0;
let score = 0;
let selected = false;

/* ---------- SCREEN CONTROL ---------- */

function startQuiz(){
document.getElementById("homeScreen").classList.add("hide");
document.getElementById("quizScreen").classList.remove("hide");
loadQuestion();
}

function backHome(){
document.getElementById("resultScreen").classList.add("hide");
document.getElementById("homeScreen").classList.remove("hide");

current = 0;
score = 0;
selected = false;
}

/* ---------- QUIZ ---------- */

function loadQuestion(){
selected = false;

let q = document.getElementById("question");
q.innerText = questions[current].q;

let options = document.getElementsByClassName("option");

for(let i=0;i<options.length;i++){
options[i].innerText = questions[current].options[i];
options[i].style.background = "#eee";
}
}

function selectAnswer(btn){
if(selected) return;

selected = true;

let options = document.getElementsByClassName("option");
let correct = questions[current].answer;

for(let i=0;i<options.length;i++){
if(options[i] === btn){
if(i === correct){
btn.style.background = "lightgreen";
score++;
}else{
btn.style.background = "tomato";
}
}
}

options[correct].style.background = "lightgreen";
}

function nextQuestion(){

if(current < questions.length - 1){
current++;
loadQuestion();
}else{
showResult();
}
}

/* ---------- RESULT ---------- */

function showResult(){
document.getElementById("quizScreen").classList.add("hide");
document.getElementById("resultScreen").classList.remove("hide");

document.getElementById("scoreText").innerText =
"Your Score: " + score + " / " + questions.length;
}