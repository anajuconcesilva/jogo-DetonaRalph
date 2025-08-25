const state= {
    view: {
        squares: document.querySelectorAll(".square"),
        enemy: document.querySelector(".enemy"),
        timeleft: document.querySelector("#time-left"),
        score: document.querySelector("#score"),
    },
    values: {
        timerId: null,
        velocity: 1000,
        hit: 0,
        result: 0,
        curretTime: 60,
    },
    actions:{
        countDownId: setInterval(countDown, 1000),

    }
};

function countDown(){
    state.values.curretTime--;
    state.view.timeleft.textContent = state.values.curretTime;

    if(state.values.curretTime <= 0){
        clearInterval(state.actions.countDownId);
        alert("GAME OVER! Seu resultado foi: " + state.values.result);
    }
}

function randomSquare(){
    state.view.squares.forEach((square) => {
        square.classList.remove("enemy");
    });

    let randomNumber = Math.floor(Math.random () * 9);
    let randomSquare = state.view.squares[randomNumber];
    randomSquare.classList.add("enemy");
    state.values.hit = randomSquare.id;
}

function move(){
    state.values.timerId= setInterval(randomSquare, state.values.velocity);
}

function addListenerHitBox(){
    state.view.squares.forEach((square) => {
        square.addEventListener("mousedown", () => {
            if(square.id === state.values.hit){
                state.values.result++;
                state.view.score.textContent = state.values.result;
                state.values.hit = null;
                playaudio();
            }
        });
    });
}

function playaudio(){
    let audio= new Audio("./src/audios/hit.m4a");
    audio.volume= 0.2;
    audio.play();
}

function initialize() {
    randomSquare();
    move();
    addListenerHitBox();
}

initialize();