const opening = document.getElementById("opening");
const giftButton = document.getElementById("giftButton");
const story = document.getElementById("story");
const videoSection = document.getElementById("videoSection");
const video = document.getElementById("memoryVideo");
const videoError = document.getElementById("videoError");
let started = false;

async function openGift() {
  if (started) return;
  started = true;
  giftButton.classList.add("opening-now");
  giftButton.disabled = true;

  setTimeout(async () => {
    opening.classList.add("opening-away");
    opening.style.transition = "opacity .8s ease, transform .8s ease";
    opening.style.opacity = "0";
    opening.style.transform = "scale(1.04)";
    setTimeout(() => {
      opening.style.display = "none";
      story.style.display = "block";
      requestAnimationFrame(() => story.classList.add("visible"));
      video.currentTime = 0;
      video.play().then(() => {
        videoError.style.display = "none";
      }).catch(() => {
        videoError.style.display = "flex";
      });
    }, 820);
  }, 1050);
}

giftButton.addEventListener("click", openGift);

video.addEventListener("ended", () => {
  // Keep the finished video visible. Only reveal a gentle scroll hint.
  videoSection.classList.add("finished");
});

video.addEventListener("error", () => {
  videoError.style.display = "flex";
  videoError.querySelector("small").textContent =
    "Tambahkan file MP4 bernama memories.mp4 ke folder assets sebelum website dipublikasikan.";
});

document.getElementById("replayButton").addEventListener("click", () => {
  video.pause();
  video.currentTime = 0;
  videoSection.classList.remove("finished");
  story.classList.remove("visible");
  story.style.display = "none";
  opening.style.display = "block";
  opening.style.opacity = "1";
  opening.style.transform = "none";
  giftButton.classList.remove("opening-now");
  giftButton.disabled = false;
  started = false;
  window.scrollTo({top:0,behavior:"smooth"});
});


/* Reveal copy and gallery elements gently as they enter the viewport. */
const revealTargets = document.querySelectorAll(
  ".letter-section .kicker, .letter-section h1, .letter-section .divider, .letter-section .letter, .letter-section .signature, .gallery-section .reveal, .closing-section .closing-final, .closing-section .replay-button"
);
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

/* Show a photo only when its file has been added to the assets folder. */
document.querySelectorAll(".photo-frame img").forEach((photo) => {
  photo.addEventListener("load", () => photo.parentElement.classList.add("has-photo"));
  photo.addEventListener("error", () => photo.parentElement.classList.remove("has-photo"));
  if (photo.complete && photo.naturalWidth > 0) photo.parentElement.classList.add("has-photo");
});
