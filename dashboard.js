
/* ---------- USER ---------- */
// ---------- AUTH ----------
let his = []
let alluser = JSON.parse(localStorage.getItem("myusers"))
let cur = localStorage.getItem("newcur");
his = alluser[cur].Quizes
console.log(his)
let found = false


/* ---------- QUIZ CONFIG ---------- */
const quizConfig = {
  html: { diamonds: 1 },
  css: { diamonds: 1 },
  js: { diamonds: 2 },
  python: { diamonds: 2 },
  cpp: { diamonds: 3 },
  php: { diamonds: 2 }
};

username.innerText = alluser[cur].Username

/* ---------- REAL QUIZ DATA ---------- */
const quizzes = {
  html: [
    { q:"What does HTML stand for?", o:["Hyper Text Markup Language","High Text Machine Language","Hyperlinks Text ML","Home Tool ML"], a:0 },
    { q:"Which tag creates a hyperlink?", o:["<a>","<link>","<href>","<url>"], a:0 },
    { q:"Which tag is used for images?", o:["<img>","<image>","<pic>","<src>"], a:0 },
    { q:"Which attribute specifies image location?", o:["src","href","link","path"], a:0 },
    { q:"Which tag creates a numbered list?", o:["<ol>","<ul>","<li>","<list>"], a:0 }
  ],

  css: [
    { q:"What does CSS stand for?", o:["Cascading Style Sheets","Creative Style System","Color Style Sheet","Computer Style Sheet"], a:0 },
    { q:"Which property changes text color?", o:["color","text-color","font-color","fgcolor"], a:0 },
    { q:"Which property controls font size?", o:["font-size","text-size","size","font"], a:0 },
    { q:"Class selectors start with?", o:[".","#","*","@"], a:0 },
    { q:"Which property sets background color?", o:["background-color","color","bg","background-style"], a:0 }
  ],

  js: [
    { q:"Which keyword declares variables?", o:["var","int","letvar","define"], a:0 },
    { q:"What does === mean?", o:["Strict equality","Assignment","Comparison","Addition"], a:0 },
    { q:"How to print to console?", o:["console.log()","print()","log.console()","echo"], a:0 },
    { q:"Click event name?", o:["onclick","onhover","onpress","onfire"], a:0 },
    { q:"JavaScript is?", o:["Interpreted","Compiled","Assembly","Binary"], a:0 }
  ],

  python: [
    { q:"Which keyword defines a function?", o:["def","function","func","define"], a:0 },
    { q:"Print output using?", o:["print()","echo()","console.log()","printf()"], a:0 },
    { q:"What is [1,2,3]?", o:["List","Tuple","Dictionary","Set"], a:0 },
    { q:"Loop keyword?", o:["for","repeat","iterate","loop"], a:0 },
    { q:"Python is case-sensitive?", o:["Yes","No","Sometimes","Depends"], a:0 }
  ],

  cpp: [
    { q:"Statement ends with?", o:[";"," :",".",","], a:0 },
    { q:"Used for output?", o:["cout","print","echo","output"], a:0 },
    { q:"Class keyword?", o:["class","struct","object","define"], a:0 },
    { q:"I/O header?", o:["<iostream>","<stdio>","<input>","<stream>"], a:0 },
    { q:"OOP means?", o:["Object Oriented Programming","Open Object Protocol","Operating Object Process","None"], a:0 }
  ],

  php: [
    { q:"PHP starts with?", o:["<?php","<php>","<?","<script>"], a:0 },
    { q:"Variable symbol?", o:["$","#","@","&"], a:0 },
    { q:"Output function?", o:["echo","print()","console.log","cout"], a:0 },
    { q:"PHP is used for?", o:["Server-side","Frontend only","Desktop apps","AI"], a:0 },
    { q:"String concat operator?", o:[".","+","&","*"], a:0 }
  ]
};

/* ---------- QUIZ ENGINE ---------- */
let currentQuiz=[], quizType="", index=0, score=0, selected=null;

function startQuiz(type){
  quizType=type;
  currentQuiz=quizzes[type];
  index=0; score=0;
  dashboard.classList.add("hidden");
  quiz.classList.remove("hidden");
  quizTitle.textContent = type.toUpperCase()+" Quiz";
  loadQuestion();
}

function loadQuestion(){
  const q=currentQuiz[index];
  questionText.textContent=`Q${index+1}. ${q.q}`;
  options.innerHTML="";
  q.o.forEach((opt,i)=>{
    const div=document.createElement("div");
    div.className="option";
    div.textContent=opt;
    div.onclick=()=>selectOption(i,div);
    options.appendChild(div);
  });
}
function selectOption(index, el){
  // Disable all options
  const opts = document.querySelectorAll(".option");
  opts.forEach(o => o.classList.add("disabled"));

  const correctIndex = currentQuiz[index].a;

  if(index === correctIndex){
    el.classList.add("correct");
    score++;
  }else{
    el.classList.add("wrong");
    opts[correctIndex].classList.add("correct");
  }

  selected = true;
}

function nextQuestion(){
  if(selected===null) return alert("Select an option");
  if(selected===currentQuiz[index].a) score++;
  selected=null;
  index++;
  index < currentQuiz.length ? loadQuestion() : finishQuiz();
  
}

goDashboard()


let myDate = new Date();
    let date = myDate.getDate();
    let hour =myDate.getHours();
    let min = myDate.getMinutes();
    let sec = myDate.getSeconds();
    let ap =(myDate.getHours()) < 12 ? 'AM' : 'PM'
   let  currentTime = `${myDate}`
//    console.log(currentTime)
function finishQuiz(){
    
  quiz.classList.add("hidden");
  result.classList.remove("hidden"); 
  const earned = score * quizConfig[quizType].diamonds;
  scoreCircle.textContent = `${score}/${currentQuiz.length}`;
  resultMsg.textContent = `You earned ${earned} diamonds 💎`;
  let quizscore = {
        Quiztype: quizType,
        Score : score,
        time : currentTime
    };
    
  his.push(quizscore)
  alluser[cur].diamond += earned 
  localStorage.setItem("myusers",JSON.stringify(alluser))
  
}

function goDashboard(){
  result.classList.add("hidden");
  dashboard.classList.remove("hidden");
  diamonds.textContent = alluser[cur].diamond;
  idme.textContent ="ID :"+ alluser[cur].ID 
  imageElement.src = alluser[cur].ProfileImage 
}

function closeprofilepop(){
 profilepop.classList.remove("open-profilepop")
}
function openproimage() {
    profilepop.classList.add("open-profilepop")
}
function saveImage() {
    const fileInput = document.getElementById('imageInput');
    const file = fileInput.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function(e) {
            // e.target.result contains the Base64 data URL
            const imageDataUrl = e.target.result;

            try {
                // Save the data URL to localStorage
                alluser[cur].ProfileImage = imageDataUrl
                localStorage.setItem("myusers",JSON.stringify(alluser))
                // localStorage.setItem('savedImage', imageDataUrl);
                alert('Image saved!');
                profilepop.classList.remove("open-profilepop")
                goDashboard()
            } catch (error) {
                if (error.name === 'QuotaExceededError') {
                    alert('Error: LocalStorage quota exceeded. Image might be too large.');
                } else {
                    alert('An error occurred while saving the image: ' + error.message);
                }
            }
        };

        reader.onerror = function(error) {
            console.error('Error reading file: ', error);
            alert('Error reading file.');
        };

        // Read the file as a Data URL (Base64 string)
        reader.readAsDataURL(file);
    } else {
        alert('Please select an image file.');
    }
}

function gohistory(){
  window.location.href="history.html"
}
function logout(){
  localStorage.setItem("newcur","")
   window.location.href="signin.html"
}

// Function to retrieve and display the image from localStorage
// function displayImage() {
//     const storedImageData = localStorage.getItem('savedImage');
//     const imageElement = document.getElementById('storedImage');
//     let Profile = alluser[cur].ProfileImage

//     if (storedImageData) {
//         // Set the src attribute to the stored Base64 data URL
//         imageElement.src = Profile;
//     } else {
//         imageElement.src = ''; // Clear image source if nothing is stored
//     }
// }

// Call displayImage on page load to show any previously saved image
// window.onload = displayImage;
// username.innerHTML = his.Username

