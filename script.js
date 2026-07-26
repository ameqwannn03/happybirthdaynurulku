const music = document.getElementById("bgMusic");
const giftButton = document.getElementById("giftButton");

giftButton.addEventListener("click", () => {

    music.play().catch(() => {});

    document.getElementById("story").scrollIntoView({
        behavior: "smooth"
    });

    giftButton.innerHTML = "❤️ I Love You ❤️";
    giftButton.disabled = true;

});

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.animate([
                {
                    opacity:0,
                    transform:"translateY(80px)"
                },
                {
                    opacity:1,
                    transform:"translateY(0)"
                }
            ],{
                duration:900,
                fill:"forwards"
            });

        }

    });

},{
    threshold:0.15
});

document.querySelectorAll(".photo,.caption,.glass,.page,.ending").forEach(el=>{

    el.style.opacity="0";

    observer.observe(el);

});
// Sakura

const petals = document.querySelector(".petals");

function createPetal(){

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.innerHTML = "🌸";

    petal.style.left = Math.random()*100+"vw";

    petal.style.animationDuration = (6+Math.random()*5)+"s";

    petal.style.fontSize = (18+Math.random()*18)+"px";

    petals.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },11000);

}

setInterval(createPetal,350);
// Sparkles

const sparkles = document.querySelector(".sparkles");

for(let i=0;i<80;i++){

    const s = document.createElement("div");

    s.className = "sparkle";

    s.style.left = Math.random()*100+"vw";
    s.style.top = Math.random()*100+"vh";

    s.style.animationDuration = (2+Math.random()*4)+"s";
    s.style.animationDelay = Math.random()*5+"s";

    sparkles.appendChild(s);

}
// Lightbox

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".photo img").forEach(img=>{

img.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImage.src=img.src;

});

});

closeLightbox.onclick=()=>{

lightbox.style.display="none";

};

lightbox.onclick=(e)=>{

if(e.target===lightbox){

lightbox.style.display="none";

}

};