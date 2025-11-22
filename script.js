// --------------------------
// Smooth Scroll to Sections
// --------------------------
function scrollToSection(id){
  const el = document.getElementById(id);
  if(!el) return;
  window.scrollTo({ top: el.offsetTop - 60, behavior: 'smooth' });
}

// --------------------------
// Mobile Navbar Toggle
// --------------------------
function toggleMenu(){
  const menu = document.getElementById('nav-links');
  if(menu.style.display === "flex") menu.style.display = "none";
  else menu.style.display = "flex";
}

// --------------------------
// Hero Slideshow Function
// --------------------------
let slideIndex = 0;
showSlides();

function showSlides(){
  const slides = document.querySelectorAll('.slide img');
  slides.forEach(slide => slide.parentElement.style.display = "none");
  slideIndex++;
  if(slideIndex > slides.length) slideIndex = 1;
  slides[slideIndex-1].parentElement.style.display = "block";
  setTimeout(showSlides, 5000); // 5s per slide
}
