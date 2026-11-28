const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const playlist = document.getElementById("song-list");
const search = document.getElementById("search");
const autoplayBtn = document.getElementById("autoplay");
const status = document.getElementById("status");


// Five offline songs

const songs = [
    {
        name: "Midnight Drive",
        artist: "Local Audio",
        file: "music/song1.mp3"
    },
    {
        name: "Dreamy Nights",
        artist: "Local Audio",
        file: "music/song2.mp3"
    },
    {
        name: "Ocean Waves",
        artist: "Local Audio",
        file: "music/song3.mp3"
    },
    {
        name: "Soft Beats",
        artist: "Local Audio",
        file: "music/song4.mp3"
    },
    {
        name: "Golden Memories",
        artist: "Local Audio",
        file: "music/song5.mp3"
    }
];

let songIndex = 0;
let autoplay = true;


// Load song

function loadSong(index) {

    title.innerText = songs[index].name;
    artist.innerText = songs[index].artist;

    audio.src = songs[index].file;
    audio.load();

    progress.value = 0;
    currentTime.innerText = "0:00";
    duration.innerText = "0:00";

    status.innerText = "";

    showPlaylist();
}


// Play song

function playSong() {

    audio.play().then(function() {

        playBtn.innerText = "⏸";
        playBtn.title = "Pause";

    }).catch(function() {

        playBtn.innerText = "▶";
        playBtn.title = "Play";

        status.innerText =
            "Song could not be played. Please check the music folder.";

    });

}


// Pause song

function pauseSong() {

    audio.pause();

    playBtn.innerText = "▶";
    playBtn.title = "Play";

}


// Play and Pause button

playBtn.addEventListener("click", function() {

    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }

});


// Next song

function nextSong() {

    songIndex++;

    if (songIndex >= songs.length) {
        songIndex = 0;
    }

    loadSong(songIndex);
    playSong();

}


// Previous song

function prevSong() {

    songIndex--;

    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }

    loadSong(songIndex);
    playSong();

}


nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);


// Show playlist

function showPlaylist() {

    playlist.innerHTML = "";

    const searchText = search.value.toLowerCase();

    let found = false;

    songs.forEach(function(song, index) {

        const songName = song.name.toLowerCase();
        const artistName = song.artist.toLowerCase();

        if (
            songName.includes(searchText) ||
            artistName.includes(searchText)
        ) {

            found = true;

            const li = document.createElement("li");

            li.innerText = song.name + " - " + song.artist;

            if (index === songIndex) {
                li.classList.add("active");
            }

            li.addEventListener("click", function() {

                songIndex = index;

                loadSong(songIndex);
                playSong();

            });

            playlist.appendChild(li);

        }

    });

    if (!found) {

        const li = document.createElement("li");

        li.innerText = "No song found";

        li.style.cursor = "default";

        playlist.appendChild(li);

    }

}


// Search songs

search.addEventListener("input", function() {

    showPlaylist();

});


// Autoplay ON / OFF

autoplayBtn.addEventListener("click", function() {

    autoplay = !autoplay;

    if (autoplay) {
        autoplayBtn.innerText = "Autoplay: ON";
    } else {
        autoplayBtn.innerText = "Autoplay: OFF";
    }

});


// Update song duration

audio.addEventListener("loadedmetadata", function() {

    if (isFinite(audio.duration)) {

        duration.innerText = formatTime(audio.duration);

    }

});


// Update progress bar

audio.addEventListener("timeupdate", function() {

    if (audio.duration) {

        progress.value =
            (audio.currentTime / audio.duration) * 100;

        currentTime.innerText =
            formatTime(audio.currentTime);

    }

});


// Convert seconds into minutes

function formatTime(time) {

    let minutes = Math.floor(time / 60);
    let seconds = Math.floor(time % 60);

    return minutes + ":" + (seconds < 10 ? "0" : "") + seconds;

}


// Change song position

progress.addEventListener("input", function() {

    if (audio.duration) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

});


// Volume control

volume.addEventListener("input", function() {

    audio.volume = Number(volume.value);

});


// Play next song when current song ends

audio.addEventListener("ended", function() {

    if (autoplay) {

        nextSong();

    } else {

        audio.currentTime = 0;

        progress.value = 0;
        currentTime.innerText = "0:00";

        playBtn.innerText = "▶";
        playBtn.title = "Play";

    }

});


// Show audio loading error

audio.addEventListener("error", function() {

    playBtn.innerText = "▶";
    playBtn.title = "Play";

    status.innerText =
        "Audio file could not be loaded. Check its file name and location.";

});


// Update button when audio pauses

audio.addEventListener("pause", function() {

    playBtn.innerText = "▶";
    playBtn.title = "Play";

});


// Update button when audio plays

audio.addEventListener("play", function() {

    playBtn.innerText = "⏸";
    playBtn.title = "Pause";

});


// Load first song

audio.volume = Number(volume.value);

loadSong(songIndex);

