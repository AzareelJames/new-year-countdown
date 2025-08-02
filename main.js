alert(`Remember!\nclick anywhere to play/pause`);
var newYear = (new Date().getFullYear()) + 1;
const countdown = document.createElement(`h1`);
countdown.classList = `countdown`;
document.body.appendChild(countdown);

const intDiv = (x, y) => Math.floor(x / y);

const bgMusic = document.createElement(`audio`);
bgMusic.src = `music.mp3`;
bgMusic.loop = true;
document.body.appendChild(bgMusic);

function getCountdown(){
    const ms = Math.floor(new Date(`${newYear}-1-1`).getTime()
    - 
    Date.now());
    let seconds = intDiv(ms, 1000);
    let minutes = intDiv(seconds, 60);
    seconds %= 60;
    let hours = intDiv(minutes, 60);
    minutes %= 60;
    let days = intDiv(hours, 24);
    hours %= 24;
    return `
    Progress: ${Math.floor(((365-days)/365)*100)}%
    Days: ${days}
    Hours: ${hours}
    Minutes: ${minutes}
    Seconds: ${seconds}`;

}

function mainLoop(){
    setTimeout(() => {
        newYear = (new Date().getFullYear()) + 1;
        countdown.innerText = getCountdown();
        mainLoop();
    }, 360);
}

var playing = false;
addEventListener(`click`, () => {
    if (!playing){
        bgMusic.play();
        playing = true;
    } else{
        bgMusic.pause();
        playing = false;
    }
});

mainLoop();