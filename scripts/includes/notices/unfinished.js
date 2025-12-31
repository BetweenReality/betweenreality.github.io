const AUDIO_BUTTON = document.getElementById("gman");
const GMAN = new Audio(AUDIO_BUTTON.getAttribute("data-gman"));
var isPlaying = false;
var playTimer;

// TODO: Generalize for any gman audio

function gman_onEndPlayback() {
    AUDIO_BUTTON.textContent = "🕨";
    GMAN.pause();
    GMAN.currentTime = 0;
    isPlaying = false;
    clearTimeout(playTimer);
}

function gman_onclick() {
    if (!isPlaying) {
        AUDIO_BUTTON.textContent = "🕪";
        GMAN.play();
        isPlaying = true;
        
        // HACK: For some reason the audio "onended" event doesn't work, and checking with hasOwnProperty returns false too, so we have to manually calculate the end
        playTimer = setTimeout(function(){ gman_onEndPlayback(); }, GMAN.duration * 1000);
    } else {
        gman_onEndPlayback();
    }
}