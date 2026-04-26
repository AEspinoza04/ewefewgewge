
const contactModal = document.getElementById("contactModal");

document.getElementById("openContact").onclick = () =>
  contactModal.style.display = "flex";

document.getElementById("closeContact").onclick = () =>
  contactModal.style.display = "none";



window.onclick = (e) => {
  if (e.target === contactModal) contactModal.style.display = "none";
};


document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();

  document.getElementById("success").style.display = "block";

  setTimeout(() => {
    contactModal.style.display = "none";
    document.getElementById("success").style.display = "none";
  }, 1500);
});


const overlay = document.createElement("div");
overlay.classList.add("zoom-overlay");

const zoomedImg = document.createElement("img");
overlay.appendChild(zoomedImg);
document.body.appendChild(overlay);

const img = document.getElementById("zoomImage");

img.addEventListener("click", () => {
  zoomedImg.src = img.src;
  overlay.style.display = "flex";
});

overlay.addEventListener("click", () => {
  overlay.style.display = "none";
});

document.addEventListener("DOMContentLoaded", function () {
  document.body.classList.add("loaded");
});


window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("fade-in");
});


window.addEventListener("DOMContentLoaded", () => {
  const headers = document.querySelectorAll("h1, h2");

  headers.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("animate");
    }, index * 200); // stagger timing
  });
});
// JavaScript Document