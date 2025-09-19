const arr = [{ songName: "Husn", url: "./songs/Husn.mp3", img:"https://i.pinimg.com/originals/ab/51/67/ab51674bcce7f7b410f50805a35f2093.png", SongDuration:"3:37"}
            ,{ songName: "Tu Hai Kahan", url: "./songs/Tu-Hai-Kahan.mp3", img:"https://i.scdn.co/image/ab67616d0000b2733fb3fb3086a40c2c5062501d", SongDuration:"4:23" }
            ,{ songName: "Mein", url: "./songs/Mein.mp3", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmOhZk-c6HS7rDHGI95LMWQ5qsQnwlU3kSGYx84nI5zQ&s", SongDuration:"5:26" }
            ,{ songName: "Dil Nu", url: "./songs/Dil Nu.mp3", img:"https://i.ytimg.com/vi/p2EdDiiVHh4/maxresdefault.jpg", SongDuration:"3:53" }
]

let poster = document.querySelector(".left");
let allSongs = document.querySelector(".all-songs");
let play = document.querySelector("#play");
let next = document.querySelector("#next");
let prevSong = document.querySelector("#prev");

const audio = new Audio()

let selectedSong = "0";

const showCard = ()=> {
    let clutter = "";
    arr.forEach((obj, idx)=> {
         clutter += `<div class="song-card" id="${idx}">
         <div class="part-1">
             <img src="${obj.img}" alt="">
             <h2>${obj.songName}</h2>
         </div>
         <h6>${obj.SongDuration}</h6>                
     </div>`;
    });
    allSongs.innerHTML = clutter;
    audio.src = arr[selectedSong].url;
    poster.style.backgroundImage = `url(${arr[selectedSong].img})`;
}
showCard()



let flag = 0;

 allSongs.addEventListener("click", (details)=> {
          console.log(arr[details.target.id].songName)
                console.log(arr[details.target.id].url)
                    selectedSong = details.target.id;
                      play.innerHTML = `<i class="ri-pause-fill"></i>`;
                         flag = 1
                          showCard()
                               audio.play();
    
 })
    
 play.addEventListener( "click",()=> {
 if(flag == 0){
    play.innerHTML = `<i class="ri-pause-fill"></i>`;
    showCard();
    audio.play();
    flag = 1;
 }else{
    play.innerHTML = `<i class="ri-play-fill"></i>`;
    showCard();
    audio.pause();
    flag = 0;
 }
   });

   next.addEventListener( "click", ()=> {
    if(selectedSong < arr.length -1){
        selectedSong++;
        play.innerHTML = `<i class="ri-pause-fill"></i>`;
        flag = 1
        showCard();
        audio.play();
        prev.style.opacity = "100";
    }else{
        next.style.opacity = "0.4";
    }
});

prev.addEventListener( "click", ()=> {
    if(selectedSong > 0 ){
        selectedSong--;
        play.innerHTML = `<i class="ri-pause-fill"></i>`;
        flag = 1
        showCard();
        audio.play();
        next.style.opacity = "100";
    }else if(selectedSong == 0){
        console.log(flag)
       prev.style.opacity = "0.4";
       selectedSong = 0;
    
    }
});


