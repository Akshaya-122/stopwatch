let sec = 0;
let min = 0;
let hr = 0;

let timer = null;
let isRunning = false;
function startwatch() {
    if (!isRunning) {
        timer = setInterval(updateTime, 1000);
        isRunning = true;
    }
}
function pausewatch() {
    clearInterval(timer);
    isRunning = false;
}
function resetwatch() {
    clearInterval(timer);
    isRunning = false;

    sec = 0;
    min = 0;
    hr = 0;

    document.getElementById("time").innerText = "00:00:00";
    document.getElementById("lapList").innerHTML = "";
}
function updateTime() {
    sec++;

    if (sec == 60) {
        sec = 0;
        min++;
    }

    if (min == 60) {
        min = 0;
        hr++;
    }
    document.getElementById("time").innerText =
        format(hr) + ":" + format(min) + ":" + format(sec);
}
function addLap() {
    if (isRunning) {
        let lapTime = document.getElementById("time").innerText;
        let li = document.createElement("li");
        li.innerText = lapTime;
        document.getElementById("lapList").appendChild(li);
    }
}
function format(value) {
    return value < 10 ? "0" + value : value;
}