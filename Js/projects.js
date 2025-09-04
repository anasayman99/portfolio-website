/*
  Author      : Anas Sadek
  File        : projects.js
  Course      : CST8285 Section 312
  Date        : July 2025
  Description : Slideshow functionality for Projects page
*/

// Select all elements with class "project-slide" into a List
const slides = document.querySelectorAll(".project-slide");

// Track the index of the currently visible slide
let current = 0;

//  Display only the slide at the given index and hide the others
function showSlide(index) {
  slides.forEach((slide, i) => {
    if (i === index) {
      slide.style.display = "block";
    } else {
      slide.style.display = "none";
    }
  });
}

// Set up click event for the "Next" button to go to the next slide (looping back to start)
document.getElementById("nextBtn").addEventListener("click", () => {
  current = (current + 1) % slides.length;
  showSlide(current);
});

// Set up click event for the "Previous" button to go to the previous slide (looping back to end)
document.getElementById("prevBtn").addEventListener("click", () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
});

// Initialize the slideshow by displaying the first slide
showSlide(current);
