
// Select the carousel and navigation buttons
const carousel = document.querySelector('.carousel');
const prevButton = document.querySelector('.arrow-left');
const nextButton = document.querySelector('.arrow-right');

// Set the middle slide as active
function updateActiveSlide() {
    const slides = carousel.querySelectorAll('.slide');

    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    slides[1].classList.add('active');
}

// Move to the next section
function nextSlide() {
    carousel.appendChild(carousel.firstElementChild);
    updateActiveSlide();
}

// Move to the previous section
function prevSlide() {
    carousel.prepend(carousel.lastElementChild);
    updateActiveSlide();
}

// Arrow button controls
nextButton.addEventListener('click', nextSlide);
prevButton.addEventListener('click', prevSlide);

// Keyboard controls
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowRight') {
        nextSlide();
    }

    if (event.key === 'ArrowLeft') {
        prevSlide();
    }
});
