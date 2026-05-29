function makeBubble() {
    let current = "";

    for (let i = 1; i <= 108; i++) {
        let num = Math.floor(Math.random() * 10);
        current += `<div class="bubbles">${num}</div>`
    }

    document.querySelector(".bubble_bottom").innerHTML = current;
};

makeBubble()

let timer = 60;

function runTimer() {
    let timerInt = setInterval(function () {
        if(timer > 0){
            timer--; 
            document.querySelector("#timerVal").textContent = timer;
        }else{
            clearInterval(timerInt);
            document.querySelector(".bubble_bottom").innerHTML = 
            `
            <h1>Game Over <span>Your Score: ${score}</span></h1>
            `;
        }
    },1000)
};

runTimer();

let hit = 0;

function getNewHit() {
    hit = Math.floor(Math.random() * 10);
    document.querySelector("#hitVal").textContent = hit;
};

getNewHit();

let score = 0;

function getScore() {
   score += 10;
   document.querySelector("#scoreVal").textContent = score;
};

let bubbleBottom = document.querySelector(".bubble_bottom");

bubbleBottom.addEventListener("click", function(e){
    let clickedNum = Number(e.target.textContent);
    if(clickedNum === hit){
        getScore();
        makeBubble();
        getNewHit();
    }
});