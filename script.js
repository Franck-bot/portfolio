// VA-10 intro sequence (unchanged)
const introContent=document.getElementById('introContent');
const kicker=document.getElementById('kickerLine');

setTimeout(()=>{
  introContent.classList.add('show');
  kicker.classList.add('show');
},1800);

// (optionnel) bouton play drone -> lance la vidéo showreel

/*
const playBtn = document.querySelector('.play-btn');
const video = document.querySelector('.video');
if(playBtn && video){
  playBtn.addEventListener('click', () => {
    video.scrollIntoView({behavior:'smooth', block:'center'});
    video.play?.();
  });
}
  */

/* =========================
   VA-12 — trigger panel-grid animation
   ========================= */

document.addEventListener("DOMContentLoaded", () => {
  const panelGrid = document.querySelector(".panel-grid");
  if (!panelGrid) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        panelGrid.classList.add("show");
        observer.disconnect(); // joue UNE SEULE FOIS
      }
    },
    { threshold: 0.15 }
  );

  observer.observe(panelGrid);
});

