const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;
let images = [];

/* 🔥 Générer 100 images dynamiquement */
for (let i = 1; i <= 100; i++) {
  const img = document.createElement("img");
  img.src = `https://picsum.photos/id/${100 + i}/400/300`;
  img.alt = "image";

  img.addEventListener("click", () => {
    currentIndex = i - 1;
    showImage();
  });

  gallery.appendChild(img);
  images.push(img);
}

/* 📸 Afficher image */
function showImage() {
  lightbox.style.display = "flex";
  lightboxImg.src = images[currentIndex].src;
}

/* ❌ Fermer */
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

/* ➡️ Suivant */
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage();
});

/* ⬅️ Précédent */
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage();
});

/* 👆 Click extérieur */
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

/* 📱 Swipe mobile */
let startX = 0;

lightbox.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

lightbox.addEventListener("touchend", (e) => {
  let endX = e.changedTouches[0].clientX;

  if (startX - endX > 50) {
    // swipe gauche → suivant
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
  }

  if (endX - startX > 50) {
    // swipe droite → précédent
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage();
  }
});