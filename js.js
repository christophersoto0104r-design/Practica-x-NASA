document.getElementById("fecha").textContent =
  new Date().toLocaleDateString("es-ES");

const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalCaption = document.getElementById("modalCaption");

gallery.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG") {
    modalImg.src = e.target.src;
    modalCaption.textContent = e.target.alt;
    modal.classList.add("open");
  }
});

modal.addEventListener("click", () => {
  modal.classList.remove("open");
});

document.getElementById("openGallery").addEventListener("click", () => {
  gallery.scrollIntoView({ behavior: "smooth" });
});

let light = false;
document.getElementById("toggleTheme").addEventListener("click", () => {
  light = !light;
  document.body.style.background = light
    ? "white"
    : "linear-gradient(180deg,#02040a 0%, #071029 60%)";
});
