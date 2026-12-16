// list of songs (add your own mp3 files here)
const songs = [
  { title: "Morning Walk", artist: "Demo Band", file: "songs/song1.wav" },
  { title: "Rainy Window", artist: "The Coders", file: "songs/song2.wav" },
  { title: "Night Drive",  artist: "Pixel Sound", file: "songs/song3.wav" }
];

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const disc = document.getElementById("disc");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const autoplay = document.getElementById("autoplay");
const playlist = document.getElementById("playlist");

let index = 0; // current song

// convert seconds to m:ss
function formatTime(sec) {
  if (isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = String(Math.floor(sec % 60)).padStart(2, "0");
  return m + ":" + s;
}

function loadSong(i) {
  index = i;
  audio.src = songs[i].file;
  document.getElementById("title").textContent = songs[i].title;
  document.getElementById("artist").textContent = songs[i].artist;
  progress.value = 0;
  document.getElementById("current").textContent = "0:00";
  document.getElementById("duration").textContent = "0:00";

  // highlight the song in the playlist
  playlist.querySelectorAll("button").forEach(function (btn, n) {
    btn.classList.toggle("active", n === i);
  });
}

function playSong() {
  audio.play().catch(function () {
    console.log("Could not play " + songs[index].file);
  });
}

function changeSong(step) {
  // % makes the list loop around
  loadSong((index + step + songs.length) % songs.length);
  playSong();
}

// make the playlist
songs.forEach(function (song, i) {
  const li = document.createElement("li");
  const btn = document.createElement("button");
  btn.textContent = song.title + " - " + song.artist;
  btn.addEventListener("click", function () {
    loadSong(i);
    playSong();
  });
  li.appendChild(btn);
  playlist.appendChild(li);
});

playBtn.addEventListener("click", function () {
  if (audio.paused) playSong();
  else audio.pause();
});

document.getElementById("next").addEventListener("click", () => changeSong(1));
document.getElementById("prev").addEventListener("click", () => changeSong(-1));

// update button and disc
audio.addEventListener("play", function () {
  playBtn.textContent = "⏸";
  disc.classList.add("playing");
});
audio.addEventListener("pause", function () {
  playBtn.textContent = "▶";
  disc.classList.remove("playing");
});

audio.addEventListener("loadedmetadata", function () {
  document.getElementById("duration").textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", function () {
  document.getElementById("current").textContent = formatTime(audio.currentTime);
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
});

// seek
progress.addEventListener("input", function () {
  if (audio.duration) {
    audio.currentTime = (progress.value / 100) * audio.duration;
  }
});

volume.addEventListener("input", () => (audio.volume = volume.value));

// autoplay next song
audio.addEventListener("ended", function () {
  if (autoplay.checked) changeSong(1);
});

audio.volume = volume.value;
loadSong(0);
