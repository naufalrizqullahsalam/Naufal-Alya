
function createSakura() {
    const flower = document.createElement("div");

    flower.classList.add("sakura");
    flower.innerHTML = "🌸";

    flower.style.left = Math.random() * 100 + "vw";
    flower.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    flower.style.fontSize =
        Math.random() * 15 + 15 + "px";

    document.body.appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, 10000);
}

setInterval(createSakura, 400);


let musicPlayer;
let musicPlaying = false;
let playerReady = false;

// YouTube API
function onYouTubeIframeAPIReady() {

    musicPlayer = new YT.Player("youtubeMusic", {

        height: "200",
        width: "300",

        videoId: "2Vv-BfVoq4g",

        playerVars: {
            autoplay: 0,
            controls: 1,
            loop: 1,
            playlist: "2Vv-BfVoq4g",
            origin: window.location.origin
        },

        events: {
            onReady: function (event) {
                playerReady = true;

                document.getElementById("musicStatus")
                    .innerText = "Musik siap diputar ♡";
            },

            onStateChange: function (event) {

                if (event.data === YT.PlayerState.PLAYING) {
                    musicPlaying = true;

                    document.getElementById("musicButton")
                        .innerText = "🔊 Music Playing";
                }

                if (event.data === YT.PlayerState.PAUSED) {
                    musicPlaying = false;

                    document.getElementById("musicButton")
                        .innerText = "🎵 Play Music";
                }
            },

            onError: function (event) {
                document.getElementById("musicStatus")
                    .innerText = "Error: " + event.data;
            }
        }
    });
}

// Tombol musik
function toggleMusic() {

    if (!playerReady) {
        document.getElementById("musicStatus")
            .innerText = "Musik sedang dimuat...";
        return;
    }

    if (musicPlaying) {
        musicPlayer.pauseVideo();
    } else {
        musicPlayer.playVideo();
    }
}


const myMusic = document.getElementById("myMusic");
const musicButton = document.getElementById("musicButton");
const musicStatus = document.getElementById("musicStatus");

function toggleMusic() {

    if (myMusic.paused) {

        myMusic.play()
            .then(() => {
                musicButton.innerHTML = "🔊 Music Playing";
                musicStatus.innerHTML = "Enjoy the memories ♡";
            })
            .catch(() => {
                musicStatus.innerHTML = "Musik gagal diputar. Periksa file MP3.";
            });

    } else {

        myMusic.pause();

        musicButton.innerHTML = "🎵 Play Music";
        musicStatus.innerHTML = "Music paused ♡";
    }
}

