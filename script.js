const mods =[
    {
        name: "FNF VS Catnap V2",
        creator: "BucketOfShrimp",
        art: "images/CNV2.jpg",
        review: "This mod is, as of current, my favorite mod of all time. I love every single song, and everything is a banger. (except for melatonin and bootleg) There are plenty of songs to play here, so enjoy all of them! The story mode is worth it to play, and the mechanics are also very cool! The difficulty level isn't too high, but it's still one I struggled with while starting FNF. I would reccomend a good amount of determination for these levels. (sidenote, current link is down, so download is on drive.)",
        download: "https://archive.org/details/vs-catnap"
    },
    {
        name: "Indie Cross",
         creator: "Currently: MORØ",  
        art: "images/fnf-indie-cross.jpg",
        review: "This is an amazing mod, with amazing songs. However.. This mod is also VERY HARD. Those who haven't the pacience for it beware. The origional weeks can be made easier, through turning off mechanics. But on the other hand.. the nightmare mechanics cannot be turned off. No matter what. Unless you delete them. Anyways, love this mod, and I'm still trying to beat the nightmare levels.",
        download: "https://gamejolt.com/games/indiecross/643540 "
    },  
    {
        name: "Jaiden Animations: Breaking Point",
        creator: "ZayDash Animates ",
        art: "images/BreakingPoint.jpg",
        review: "This mod is very well thought out. The story is a bit of a hard one to accept for the mod, as I feel it might be insensitive, but at the same time, the implications behind the song create a story like no other. It's incredible what this mod can do without the use of any pre or post game cutscenes.", 
        download: "https://kbhgames.com/game/fnf-pibby-vs-jaiden-animations-breaking-point"      
    },
     {  
        name: "Sonic Rewrite Round 2",
        creator: "Springless",
        art: "images/rewrite-round-2.webp",
        review: "This mod is a very.. intresting one. Severe flashing lights warning btw. This mod has been classified 'a virus' by my friends. In reality, it isn't. It actually does a very amazing thing known as trancparency windows! Essentially, it uses the background of the framed window, and makes it see through. It also does some window interaction, and is one of the coolest mods I think I've ever seen. Difficulty? Very hard.", 
        download: "https://gamebanana.com/mods/599931"      
    },
    {   
        name: "FNF Funkmon",
        creator: "Matsuzaka Satou (I think)",
        art: "images/Funkmon.jpg",
        review: "This mod is a fun one, but I mainly would play it for the special mechanics. The eevee is adorable, I must say. But my favorite song is the bad egg one, in which the screen gets a bit weird. Love it. Difficulty? Moderately hard.", 
        download: "https://gamebanana.com/mods/404930"      
    },
    {
        name: "FNF VS Silly Billy",
        creator: "Churgney Gurgney",
        art: "images/SillyBilly.jpg", 
        review: "The first mod I ever played. I must have played this mod 6 times in a row. I love the music composition, it really adds to the surreal experience of playing this mod. Difficulty? Not that hard.", 
        download: "https://gamebanana.com/mods/538331"      
    },
    {  
        name: "FNF Vs Gorefield", 
        creator: "BitfoxOriginal", 
        art: "images/Gorefield.jpg", 
        review: "This mod is a hard one to beat. I have beat all of the songs seperately, but in one week? Too hard for me... or too long, I should say. You have to have very quick reflexes for this one.. a lot of notes to dodge. Difficulty? Hard.",  
        download: "https://gamebanana.com/mods/501201"        
    },  
     {   
        name: "FNF VS Darksheep With Modchart", 
        creator: "KadeDeveloper",
        art: "images/FNFDarkSheepWIthModchart.webp",
        review: "Um.. This one is very very hard. All I have to say. (I have only beat it once)", 
        download: "https://gamebanana.com/mods/427417"       
    }, 
     {   
        name: "FNF Vs Geometry Dash", 
        creator: "ItsMeGeoGD",
        art: "images/FNFGEo.jpg", 
        review: "This mod is unique in its own way. It has a lot of cool sounds and visual effects. not my favorite mod, but still a great one overall. I would reccomend this mod, but only for those with the requirenments.. it can get high on RAM usage. Difficulty? Average.", 
        download: "https://gamebanana.com/mods/679610"       
    },
     {
        name: "FNF Pibby Corruption",
        creator: "dayybloom",
        art: "images/Pibby.jpg",
        review: "The link here is the demo, and should have the full game linked? I think? Anyways, this mod is also moderately hard. Not too bad, but sometimes (playing it on the chromebook I have) would be difficult. Anyways, very cool and intricate mod, and It would be one I reccomend. Just not the first.", 
        download: "https://gamejolt.com/games/PibbyCorrupted/675182"      
    },
     { 
        name: "FNF Parkpass",
        creator: "Mkv8 (I believe)",
        art: "images/Parkpass.jpg",
        review: "This mod.. is one of my favorite, mainly for the fact it touches my heart. It's such a cute mod, with an amazing cutscene and cool music. The calmer vibe of this one shot helps me to calm down. Love it. Difficulty? Easy.", 
        download: "https://gamebanana.com/mods/574330"        
    },
     {
        name: "FNF Vs Sonic.EXE",
        creator: "Treno (Again, not 100% sure.)",
        art: "images/vs-sonic-exe-fnf-mod-vs-sonic-exe-fnf-mod-3.avif",
        review: "This mod is meh. No matter what I haven't been able to beat triple trouble due to a reoccuring bug. Difficulty: Pretty hard.", 
        download: "https://gamebanana.com/mods/316022"       
    }, 
     /*{
        name: "",
        creator: "",
        art: "",  
        review: "", 
        download: ""       
    },*/   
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

