let songs = [
    { title: "Song 1", src: "songs/Chahu mai ya na Aashqui 2.mp3" },
    { title: "Song 2", src: "songs/song2.mp3" },
    { title: "Song 3", src: "songs/song3.mp3" }
];

let currentSong = 0;
let audio = document.getElementById("audio");
let songTitle = document.getElementById("song-title");

function loadSong(index) {
    audio.src = songs[index].src;
    songTitle.innerText = songs[index].title;
}

document.getElementById("play").onclick = () => audio.play();
document.getElementById("pause").onclick = () => audio.pause();
document.getElementById("stop").onclick = () => {
    audio.pause();
    audio.currentTime = 0;
};

document.getElementById("next").onclick = () => {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    audio.play();
};

document.getElementById("prev").onclick = () => {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
    audio.play();
};

document.getElementById("volume").oninput = (e) => {
    audio.volume = e.target.value;
};

// Load first song by default
loadSong(currentSong);
