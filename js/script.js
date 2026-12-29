
const carousel = document.querySelector('.carousel');
const prevButton = document.querySelector('.arrow-left');
const nextButton = document.querySelector('.arrow-right');

let isAnimating = false;

// Highlight the centered slide
function updateActiveSlide() {
    const slides = carousel.querySelectorAll('.slide');

    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    slides[1].classList.add('active');
}

// Animate the carousel
async function moveSlide(direction) {
    if (isAnimating) return;
    isAnimating = true;

    const slides = carousel.querySelectorAll('.slide');

    const distance =
        slides[1].offsetLeft - slides[0].offsetLeft;

    const original = direction === 1
        ? carousel.firstElementChild
        : carousel.lastElementChild;

    const clone = original.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');

    if (direction === 1) {
        carousel.appendChild(clone);
    } else {
        carousel.prepend(clone);
    }

    const start = direction * distance / 2;
    const end = -start;

    const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    const animation = carousel.animate(
        [
            {
                transform: `translateX(calc(-50% + ${start}px))`
            },
            {
                transform: `translateX(calc(-50% + ${end}px))`
            }
        ],
        {
            duration: reduceMotion ? 0 : 650,
            easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
            fill: 'forwards'
        }
    );

    await animation.finished;

    clone.remove();

    if (direction === 1) {
        carousel.appendChild(original);
    } else {
        carousel.prepend(original);
    }

    animation.cancel();
    updateActiveSlide();
    isAnimating = false;
}

// Arrow controls
nextButton.addEventListener('click', () => moveSlide(1));
prevButton.addEventListener('click', () => moveSlide(-1));

// Keyboard controls
document.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') {
        moveSlide(1);
    }

    if (event.key === 'ArrowLeft') {
        moveSlide(-1);
    }
});

// Clicking a side image
carousel.addEventListener('click', event => {
    if (isAnimating) return;

    const slide = event.target.closest('.slide');
    const slides = [...carousel.querySelectorAll('.slide')];
    const index = slides.indexOf(slide);

    if (index === 0) moveSlide(-1);
    if (index === 2) moveSlide(1);
});
