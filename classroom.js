/* ==========================================
   CLASSROOM.JS
   Kusuu ❤️ Naagii Love Story
========================================== */

// Background Music
const music = document.getElementById("bgMusic");

if (music) {
    music.volume = 0.35;

    document.body.addEventListener("click", () => {
        music.play().catch(() => {});
    }, { once: true });
}

// Continue Button
const continueBtn = document.getElementById("continueStory");

if (continueBtn) {
    continueBtn.addEventListener("click", () => {

        document.body.style.transition = "opacity 1s";
        document.body.style.opacity = "0";

        setTimeout(() => {
            window.location.href = "confession.html";
        },1000);

    });
}

// Fade In Sections
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}else{

entry.target.style.opacity=".2";

}

});

},{
threshold:0.35
});

sections.forEach((section)=>{

section.style.opacity="0";
section.style.transform="translateY(80px)";
section.style.transition="all 1.5s ease";

observer.observe(section);

});

// Floating Heart Generator
function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-30px";

heart.style.fontSize=(18+Math.random()*20)+"px";

heart.style.opacity="0.8";

heart.style.pointerEvents="none";

heart.style.transition="transform 8s linear, opacity 8s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform=`translateY(-120vh) rotate(${Math.random()*360}deg)`;

heart.style.opacity="0";

},50);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,1800);

// Character Hover Glow
const characters=document.querySelectorAll(".girl-character img,.boy-character img");

characters.forEach((img)=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.08)";
img.style.filter="drop-shadow(0 0 40px pink)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";
img.style.filter="drop-shadow(0 0 25px white)";

});

});

// Movie Quote Fade
const quote=document.querySelector(".movieQuote");

window.addEventListener("scroll",()=>{

if(!quote) return;

const top=quote.getBoundingClientRect().top;

if(top<window.innerHeight-120){

quote.style.opacity="1";
quote.style.transform="translateY(0)";

}

});

if(quote){

quote.style.opacity="0";

quote.style.transform="translateY(70px)";

quote.style.transition="1.5s";

}

// Smooth Scroll
document.documentElement.style.scrollBehavior="smooth";
