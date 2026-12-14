const mods =[
    {
        name: "FNF VS Catnap V2",
        creator: "BucketOfShrimp",
        art: "images/CNV2.jpg",
        review: "This mod is, as of current, my favorite mod of all time. I love every single song, and everything is a banger. (except for melatonin and bootleg) There are plenty of songs to play here, so enjoy all of them! The story mode is worth it to play, and the mechanics are also very cool! `<br>` does this work?(sidenote, current link is down, so download is on drive.)",
        download: "https://archive.org/details/vs-catnap"
    },
    {
        name: "Indie Cross",
         creator: "No Clue",  
        art: "",
        review: "This is an amazing mod, with amazing songs. However.. This mod is also VERY HARD. Those who haven't the pacience for it beware.",
        download: "https://gamejolt.com/games/indiecross/643540 "
    },  
    {
        name: "Jaiden Animations: Breaking Point",
        creator: "NO clue",
        art: "Not yet",
        review: "This mod is very well thought out.", 
        download: ""      
    },
     {
        name: "Sonic Rewrite Round 2",
        creator: "Springless",
        art: "images/rewrite-round-2.webp",
        review: "To be Written", 
        download: "https://gamebanana.com/mods/599931"      
    },
    {
        name: "FNF Funkmon",
        creator: "",
        art: "",
        review: "", 
        download: ""      
    },
    {
        name: "FNF VS Silly Billy",
        creator: "",
        art: "",
        review: "", 
        download: ""      
    },
    {
        name: "FNF Vs Gorefield",
        creator: "",
        art: "",
        review: "", 
        download: ""      
    },
     {
        name: "",
        creator: "",
        art: "",
        review: "", 
        download: ""       
    },
     {
        name: "",
        creator: "",
        art: "",
        review: "", 
        download: ""      
    },
     {
        name: "",
        creator: "",
        art: "",
        review: "", 
        download: ""      
    },
     {
        name: "",
        creator: "",
        art: "",
        review: "", 
        download: ""      
    },
     {
        name: "",
        creator: "",
        art: "",
        review: "", 
        download: ""      
    },
     {
        name: "",
        creator: "",
        art: "",
        review: "", 
        download: ""      
    },
];
      
const modContainer = document.getElementById("modContainer");
function displayMods(){
    modContainer.innerHTML="";
    mods.forEach((mod, index)=> {
    const card = document.createElement("div")
    card.className = "mod-card";
    card.innerHTML = `<div class="mod-art"> <img src="${mod.art}" alt="${mod.name}"> </div> <div class="mod-info"> <h3>${mod.name}</h3> <p>Created by ${mod.creator}</p> </div>`;
    card.addEventListener("click", () => openMod(index));
    modContainer.appendChild(card);


    });
}
displayMods(); 

const modOverlay = document.getElementById("modOverlay");
const popupArtwork = document.getElementById("popupArtwork");
const popupName = document.getElementById("popupName");
const popupCreator = document.getElementById("popupCreator");
const popupReview = document.getElementById("popupReview");
const popupDownload = document.getElementById("popupDownload");


function openMod(index) {
const mod = mods[index];
popupArtwork.src = mod.art;
popupName.textContent= mod.name;
popupCreator.textContent = "Created by: "+ mod.creator;
popupReview.textContent = mod.review;
popupDownload.href = mod.download;
modOverlay.classList.add("active");
}
document.getElementById("closePopup").addEventListener("click", ()=> {
    modOverlay.classList.remove("active");
});

modOverlay.addEventListener("click", (event) => 
    { 
        if (event.target === modOverlay) {
            modOverlay.classList.remove("active");
        }
    });

