
let gameSeq = [];
let userSeq = [];
let highScore = 0;
let started = false;
let level = 0;

let btns =["yellow" , "pink", "blue" , "green"];
let highScoreT = document.querySelector("#highScore");
let h2 = document.querySelector("h2");

// COZY SOUND EFFECTS 🎵

let audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function cozySound(frequency, duration = 0.35) {

    let oscillator = audioCtx.createOscillator();
    let gain = audioCtx.createGain();

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(
        frequency,
        audioCtx.currentTime
    );

    gain.gain.setValueAtTime(
        0.001,
        audioCtx.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.15,
        audioCtx.currentTime + 0.03
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioCtx.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioCtx.destination);

    oscillator.start();

    oscillator.stop(
        audioCtx.currentTime + duration
    );
}

function btnFlash(btn){
  btn.classList.add("flash");
  cozySound(523);
  setTimeout(function(){
    btn.classList.remove("flash")
  },250)};

function userFlash(btn){
  btn.classList.add("userPress");
  cozySound(659);
  setTimeout(function(){
    btn.classList.remove("userPress")
  },250)};

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game has started");
        started = true;
        levelUp();
    }
});
function levelUp(){
    userSeq=[];
    level++;
    h2.innerText = `Level ${level}`;
     let randomIdx = Math.floor(Math.random() *4);
     let randomColor = btns[randomIdx];
    let randombtn = document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);
    console.log(gameSeq);
     btnFlash(randombtn);
};

function checkAns(idx){

  if(userSeq[idx] === gameSeq[idx]){
     if(userSeq.length==gameSeq.length){
    setTimeout(levelUp,1000);
    }
  }
  else {
    cozySound(220,0.6);
    if ( level > highScore){
        highScore = level;
        highScoreT.innerText = `Highest Score: ${highScore}`;
    }
    
    h2.innerHTML= `***GAME OVER YOUR SCORE IS <b>${level}</b>***<br>PRESS ANY KEY TO START AGAIN`;
    document.querySelector(".game-box").style.backgroundColor = "red";
    setTimeout(function(){
        document.querySelector(".game-box").style.backgroundColor = "#FFF8ED"},150);
    reset();
  }
};

function btnPress(){
    let btn = this;
    userFlash(btn);
    
   userColor = btn.getAttribute("id");
   userSeq.push(userColor);

   checkAns(userSeq.length-1);
}  
 
let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
  btn.addEventListener("click", btnPress);
}
function reset() {
    started = false;
    level = 0;
    gameSeq = [];
    userSeq =[];
}