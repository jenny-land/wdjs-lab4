let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
  // Wrap around if out of bounds
  if (index >= slides.length) currentSlide = 0;
  else if (index < 0) currentSlide = slides.length - 1;
  else currentSlide = index;

  slides.forEach((slide, i) => {
    slide.style.display = (i === currentSlide) ? "block" : "none";
  });
}

function changeSlide(direction) {
  showSlide(currentSlide + direction);
}
function loadSlides() {
  const listContainers = document.querySelectorAll(".list-container");

  listContainers.forEach((listContainer, i) => {
    listContainer.classList.add("hidden")
  });

   const slideshowContainers = document.querySelectorAll(".slideshow-container");

  slideshowContainers.forEach((slideshowContainer, i) => {
    slideshowContainer.classList.remove("hidden")
  });
}


loadSlides()

// Initial display
showSlide(currentSlide);

