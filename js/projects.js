const modal = document.getElementById("myModal");
const modalImage = document.getElementById("img01");
const caption = document.getElementById("caption");
const closeButton = modal.querySelector(".close");
let activeImage;

function openModal(image) {
  activeImage = image;
  modalImage.src = image.currentSrc || image.src;
  modalImage.alt = image.alt;

  const imageCaption = image.closest(".gallery-img").querySelector(".img-desc");
  caption.textContent = imageCaption
    ? imageCaption.textContent.trim()
    : image.alt;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  closeButton.focus();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  activeImage.focus();
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const image = event.target.closest(".zoom");
  if (image instanceof HTMLImageElement) {
    openModal(image);
  } else if (event.target === closeButton || event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target instanceof HTMLImageElement &&
    event.target.classList.contains("zoom")
  ) {
    event.preventDefault();
    openModal(event.target);
    return;
  }

  if (!modal.classList.contains("is-open")) return;

  if (event.key === "Escape") {
    closeModal();
  } else if (event.key === "Tab") {
    event.preventDefault();
    closeButton.focus();
  }
});
