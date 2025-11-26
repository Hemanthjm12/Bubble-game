function bubble() {
  var stores = "";
  for (var i = 1; i <= 175; i++) {
    let num = Math.floor(Math.random() * 10);

    stores += `<div class="bubble">${num}</div>`;
  }

  document.querySelector(".pbottom").innerHTML = stores;
}



var timer = 6;
var score=0;
var hit=0;

function hitrn(){
 hit=Math.floor(Math.random()*10);
document.querySelector("#hitbox").textContent=hit;
}

function runTimer() {
  var timerInt = setInterval(function () {
    if (timer > 0) {
      timer--;
      document.querySelector("#timerbox").textContent = timer;
    } else {
      clearInterval(timerInt);
      document.querySelector(".pbottom").innerHTML=` <h1>Game over</h1><h1>Your score is ${score}</h1>`;
      
    }
  }, 1000);
}

function scorern(){
score+=10;
document.querySelector("#scorebox").textContent=score;
}

document.querySelector(".pbottom").addEventListener("click", function(details){
    var clikedNum=(Number(details.target.textContent));
    if(clikedNum == hit){
        scorern();
        hitrn();
        
    }
})
runTimer();
bubble();
// scorern();
hitrn();