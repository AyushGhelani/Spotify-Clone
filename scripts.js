

console.log("This is form js")

async function getSongs() {
    let a = await fetch("http://10.10.4.50:3000/songs")
    let responce = await a.text();
    let div = document.createElement("div")
    div.innerHTML = responce;
    let as = div.getElementsByTagName("a")
    let songs = []
    for (let idx = 0; idx < as.length; idx++) {
        const element = as[idx];
        if (element.href.endsWith(".mp3")) songs.push(element.href)
    }
    return songs 
}
async function getPoster() {
    let a = await fetch("http://10.10.4.50:3000/images/poster")
    let responce = await a.text();
    let div = document.createElement("div")
    div.innerHTML = responce;
    let as = div.getElementsByTagName("a")
    let posters = []
    for (let idx = 0; idx < as.length; idx++) {
        const element = as[idx];
        if (element.href.endsWith(".jpg")) posters.push(element.href)
    }
    return posters

}
async function getSinger() {
    let a = await fetch("http://10.10.4.50:3000/images/singer")
    let responce = await a.text();
    let div = document.createElement("div")
    div.innerHTML = responce;
    let as = div.getElementsByTagName("a")
    let singer = []
    for (let idx = 0; idx < as.length; idx++) {
        const element = as[idx];
        if (element.href.endsWith(".jpg")) singer.push(element.href)
    }
    return singer

}
async function getSongNames() {

    let a = await fetch("http://10.10.4.50:3000/names/songname.txt");
    let response = await a.text();
    let songNames = response.split("\n");

    let names = [];

    for (let idx = 0; idx < songNames.length; idx++) {

        let name = songNames[idx].trim();
        if (name !== "") names.push(name);

    }
    // console.log(names);
    return names;
}
async function getArtistNames() {

    let a = await fetch("http://10.10.4.50:3000/names/artist.txt");
    let response = await a.text();
    let artistNames = response.split("\n");

    let names = [];

    for (let idx = 0; idx < artistNames.length; idx++) {

        let name = artistNames[idx].trim();
        if (name !== "") names.push(name);

    }
    // console.log(names);
    return names;
}
async function getSingerNames() {

    let a = await fetch("http://10.10.4.50:3000/names/singername.txt");
    let response = await a.text();
    let artistNames = response.split("\n");

    let names = [];

    for (let idx = 0; idx < artistNames.length; idx++) {

        let name = artistNames[idx].trim();
        if (name !== "") names.push(name);

    }
    // console.log(names);
    return names;
}


let audio = [];

async function main() {

    let songs = await getSongs()
    let posters = await getPoster()
    let songname = await getSongNames()
    let artistNames = await getArtistNames()
    let singers=await getSinger()
    let singername=await getSingerNames()


    for (let idx = 0; idx < songs.length; idx++) {
        audio.push(new Audio(songs[idx]))
    }


    let box = document.querySelector(".boxes1")
    let bar = document.querySelector(".leftbar")
    let currtime = document.querySelector(".currtime")
    let duration = document.querySelector(".duration")
    let box2 = document.querySelector(".boxes2")



    for (let idx = 0; idx < posters.length; idx++) {
        box.innerHTML += `<div class="box box${idx} border">
                        <button class="play-btn" id="play-btn${idx}">
                            <img src="images/logos/play.svg" alt="Play">
                        </button>
                        <img class="box-img" src="${posters[idx]}" alt="">
                        
                        <div class="txt">
                            <div class="title">${songname[idx]}</div>
                            <div class="owner">${artistNames[idx]}</div>
                        </div>
                    </div>
        `

    }
    for (let idx = 0; idx < singers.length; idx++) {
        box2.innerHTML += `<div class="box box${idx} border">
                        <img src="${singers[idx]}" alt="">
                        <div class="txt">
                            <div class="title">${singername[idx]}</div>
                            <div class="owner">Artist</div>
                        </div>
                    </div>
        `

    }
    let currentsong = audio[0];

    function updatePlaybar(idx) {
        bar.innerHTML = `
        <div class="leftbar-1 ">
            <img src="${posters[idx]}" alt="">
        </div>

        <div class="leftbar-2 ">
            <span class="p1">${songname[idx]}</span>
            <span class="p2">${artistNames[idx]}</span>
        </div>

        <div class="leftbar-3 ">
            <button>
                <img class="make-gray" src="images/playbar/create2.svg">
            </button>
        </divspan
    `;

        currtime.innerText = "00:00";
        duration.innerText = formatTime(currentsong.duration);


    }

    audio[0].addEventListener("loadedmetadata", () => {
        updatePlaybar(0);
    });



    for (let idx = 0; idx < audio.length; idx++) {

        document.getElementById("play-btn" + idx).addEventListener("click", () => {
            audio.forEach((song, i) => {
                if (i !== idx) {
                    song.pause();
                    song.currentTime = 0;
                }
                currentsong = audio[idx];
            });

            currentsong.play();
            puse.src = "images/playbar/puse.svg"


            updatePlaybar(idx);

        });


    }
    document.getElementById("puse-btn").addEventListener("click", () => {
        if (currentsong.paused) {
            currentsong.play();
            puse.src = "images/playbar/puse.svg"
        }
        else {
            currentsong.pause()
            puse.src = "images/playbar/play2.svg"
        }
    });


    document.querySelector(".seekbar").addEventListener("click", e => {
        let seekbar = e.currentTarget;
        const circle = document.querySelector(".circle");
        const rect = seekbar.getBoundingClientRect();

        let progress = ((e.clientX - rect.left) / rect.width) * 100;
        progress = Math.max(0, Math.min(100, progress));

        circle.style.left = progress + "%";
        currentsong.currentTime = (currentsong.duration * progress) / 100
        seekbar.style.background = `
        linear-gradient(
            to right,
            #ffffff ${progress}%,
            #484848 ${progress}%
        ) `



    })

    const seekbar = document.querySelector(".seekbar");
    const circle = document.querySelector(".circle");

    audio.forEach((song) => {
        song.addEventListener("timeupdate", () => {

            if (!currentsong.duration) return;

            let progress =
                (currentsong.currentTime / currentsong.duration) * 100;

            if (song === currentsong) {
                currtime.innerText = formatTime(song.currentTime);
                duration.innerText = formatTime(song.duration);
            }
            circle.style.left = progress + "%";

            seekbar.style.background = `
        linear-gradient(
            to right,
            #ffffff ${progress}%,
            #484848 ${progress}%
        )`
        });
    });
    const hamburgers = document.querySelector(".hamburgar");
    const left = document.querySelector(".left");

    hamburgers.addEventListener("click", e => {
        left.style.left = 0;
        left.style.zIndex = "2";

    })

    const close = document.querySelector(".close");

    close.addEventListener("click", () => {
        left.style.left = -100 + "%";
    })
    
    
    // next - previous
    let next = document.querySelector(".next")
    let previous = document.querySelector(".previous")
    let length = audio.length

    next.addEventListener("click", () => {
        let index = audio.indexOf(currentsong)
    
        if (index + 1 < length) {
            currentsong.pause();
            currentsong.currentTime = 0;
            currentsong = audio[index + 1];
            currentsong.play();
            updatePlaybar(index + 1);

        }
    })
    previous.addEventListener("click", () => {
        let index = audio.indexOf(currentsong)
    
        if (index-1 >= 0) {
            currentsong.pause();
            currentsong.currentTime = 0;
            currentsong = audio[index - 1];
            currentsong.play();
            updatePlaybar(index - 1);

        }
    })

    document.querySelector(".seekbar2").addEventListener("click", e => {
        let seekbar = e.currentTarget;
        const circle = document.querySelector(".circle2");
        const rect = seekbar.getBoundingClientRect();

        let progress = ((e.clientX - rect.left) / rect.width) * 100;
        progress = Math.max(0, Math.min(100, progress));

        let vol=document.querySelector(".vol-btn")
        if(progress<=33)vol.src="images/playbar/volume1.svg"
        else if(progress<=66)vol.src="images/playbar/volume2.svg"
        else vol.src="images/playbar/volume3.svg"

        circle.style.left = progress + "%";
        
        currentsong.volume = progress / 100;

        seekbar.style.background = `
        linear-gradient(
            to right,
            #1db954 ${progress}%,
            #484848 ${progress}%
        ) `

    })

}
main()


function formatTime(seconds) {
    if (isNaN(seconds) || !isFinite(seconds)) {
        return "00:00";
    }
    seconds = Math.floor(seconds);

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}



