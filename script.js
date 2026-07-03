/* =========================
   MOBILE MENU
========================= */
function toggleMenu(){
  document.getElementById("menu").classList.toggle("show");
}


/* =========================
   TYPING EFFECT
========================= */
const text =
"Full Stack Developer • App Developer • Graphics Designer • Building The Future";

let index = 0;

function typeEffect(){

  const typing = document.getElementById("typing");

  if(index < text.length){
    typing.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 65);
  }

}

typeEffect();


/* =========================
   CUSTOM CURSOR
========================= */
const cursor = document.querySelector(".cursor");
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";

});


/* =========================
   SCROLL REVEAL
========================= */
const revealItems = document.querySelectorAll(
  ".card, .glass, .social-box, .skill-box"
);

/* hidden initially */
revealItems.forEach(item=>{
  item.style.opacity = "0";
  item.style.transform = "translateY(40px)";
  item.style.transition = "all .8s ease";
});

function revealOnScroll(){

  revealItems.forEach(item=>{

    const top = item.getBoundingClientRect().top;

    if(top < window.innerHeight - 80){

      item.style.opacity = "1";
      item.style.transform = "translateY(0px)";

    }

  });

}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


/* =========================
   3D PROJECT CARD EFFECT
========================= */
const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

  card.addEventListener("mousemove",(e)=>{

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = -(y - rect.height/2) / 12;
    const rotateY = (x - rect.width/2) / 12;

    card.style.transform =
      `perspective(800px)
       rotateX(${rotateX}deg)
       rotateY(${rotateY}deg)
       translateY(-8px)`;

  });

  card.addEventListener("mouseleave",()=>{

    card.style.transform =
      "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)";

  });

});


/* =========================
   AI CHATBOT SIMPLE MESSAGES
========================= */
const chatBody = document.querySelector(".chat-body");

const aiMessages = [

 "Welcome to Anupydv Universe 🚀",

 "I am Anup AI 🤖",

 "Check projects and skills section 👨‍💻",

 "Future Full Stack Engineer detected ⚡"

];

let msgIndex = 0;

setInterval(()=>{

  chatBody.innerHTML =
   "<p>" + aiMessages[msgIndex] + "</p>";

  msgIndex++;

  if(msgIndex >= aiMessages.length){
    msgIndex = 0;
  }

},4000);


/* =========================
   MUSIC BUTTON
========================= */
const musicBtn = document.getElementById("music-toggle");

let musicOn = false;
let bgMusic = null;

// Initialize audio player
function initAudio() {
  if (!bgMusic) {
    bgMusic = new Audio('music.webm');
    bgMusic.loop = true;
    bgMusic.volume = 0.5;
    bgMusic.preload = 'auto';
    
    bgMusic.addEventListener('error', () => {
      console.error('Audio error:', bgMusic.error);
      if (bgMusic.error) {
        const errorCode = bgMusic.error.code;
        const errorMsg = ['', 'ABORTED', 'NETWORK', 'DECODE', 'SRC_NOT_SUPPORTED'][errorCode];
        console.error('Error code:', errorCode, '(' + errorMsg + ')');
        alert('Audio error: ' + errorMsg + '. Check that music.webm is available in the same folder.');
      }
    });
    
    bgMusic.addEventListener('canplay', () => {
      console.log('Audio ready to play');
    });
  }
}

musicBtn.addEventListener("click", () => {
  try {
    if (!bgMusic) {
      initAudio();
    }
    
    if (musicOn === false) {
      bgMusic.play().then(() => {
        musicBtn.innerHTML = "🔇";
        musicOn = true;
      }).catch(err => {
        console.error('Play error:', err);
        alert('Unable to play audio. Please click the button again or use a browser that allows click-to-play.');
      });
    } else {
      bgMusic.pause();
      musicBtn.innerHTML = "🎵";
      musicOn = false;
    }
  } catch(error) {
    console.error('Click error:', error);
  }
});


/* =========================
   RESUME BUTTON ALERT
========================= */
const resumeBtn = document.querySelector(".resume");

resumeBtn.addEventListener("click",(e)=>{

  e.preventDefault();

  alert("Resume PDF not uploaded yet. Add resume.pdf later.");

});


/* =========================
   CONSOLE SIGNATURE
========================= */
console.log("ANUPYDV Ultimate Portfolio Loaded 🚀");