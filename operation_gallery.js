const galleryImages = document.querySelectorAll(".gallery img");
const overlay = document.querySelector(".overlay-background");
const overlayImg = document.getElementById("overlay-img");

// Show overlay with clicked image
galleryImages.forEach((img) => {
  img.addEventListener("click", () => {
    overlayImg.src = img.src;
    overlay.classList.remove("hidden");
  });
});

const closeButton = document.querySelector(".close-button");

closeButton.addEventListener("click", () => {
  overlay.classList.add("hidden");
});
