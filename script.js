let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timer = null;

function updateDisplay(){

document.getElementById("minutes").innerText =
minutes < 10 ? "0" + minutes : minutes;

document.getElementById("seconds").innerText =
seconds < 10 ? "0" + seconds : seconds;

document.getElementById("milliseconds").innerText =
milliseconds < 10 ? "0" + milliseconds : milliseconds;

}

function startTimer(){

if(timer !== null) return;

timer = setInterval(()=>{

milliseconds++;

if(milliseconds == 100){
milliseconds = 0;
seconds++;
}

if(seconds == 60){
seconds = 0;
minutes++;
}

updateDisplay();

},10);

}

function pauseTimer(){
clearInterval(timer);
timer = null;
}

function resetTimer(){

pauseTimer();

minutes = 0;
seconds = 0;
milliseconds = 0;

updateDisplay();

document.getElementById("laps").innerHTML = "";

}

function lapTime(){

let lap = document.createElement("li");

lap.innerText =
`${minutes < 10 ? "0"+minutes:minutes} :
${seconds < 10 ? "0"+seconds:seconds} :
${milliseconds < 10 ? "0"+milliseconds:milliseconds}`;

document.getElementById("laps").appendChild(lap);

}

document.getElementById("start").onclick = startTimer;
document.getElementById("pause").onclick = pauseTimer;
document.getElementById("reset").onclick = resetTimer;
document.getElementById("lap").onclick = lapTime;

updateDisplay();