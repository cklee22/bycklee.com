
const carousel = document.querySelector('.carousel');
const prevButton = document.querySelector('.arrow-left');
const nextButton = document.querySelector('.arrow-right');

let isAnimating = false;

const animationDuration = 450;
const animationEasing = 'cubic-bezier(0.22, 0.61, 0.36, 1)';

// Highlight the middle slide
function updateActiveSlide() {
    const slides = carousel.querySelectorAll('.slide');

    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    slides[1].classList.add('active');
}

// Move the carousel
function moveSlide(direction) {
    if (isAnimating) return;

    const original = direction === 1
        ? carousel.firstElementChild
        : carousel.lastElementChild;

    // Respect the user's Reduce Motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        if (direction === 1) {
            carousel.appendChild(original);
        } else {
            carousel.prepend(original);
        }

        updateActiveSlide();
        return;
    }

    isAnimating = true;
    carousel.classList.add('moving');

    const slides = carousel.querySelectorAll('.slide');

    const distance =
        slides[1].getBoundingClientRect().left -
        slides[0].getBoundingClientRect().left;

    const clone = original.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');

    if (direction === 1) {
        carousel.appendChild(clone);
    } else {
        carousel.prepend(clone);
    }

    const center =
        -carousel.getBoundingClientRect().width / 2;

    const start = center + direction * distance / 2;
    const end = center - direction * distance / 2;

    // Set the starting position
    carousel.style.transition = 'none';
    carousel.style.transform = `translateX(${start}px)`;

    carousel.getBoundingClientRect();

    let fallback;
    let completed = false;

    // Reset after animation
    function finish() {
        if (completed) return;
        completed = true;

        clearTimeout(fallback);

        carousel.removeEventListener('transitionend', onEnd);
        carousel.style.transition = 'none';

        clone.remove();

        if (direction === 1) {
            carousel.appendChild(original);
        } else {
            carousel.prepend(original);
        }

        carousel.style.transform = 'translateX(-50%)';

        updateActiveSlide();

        carousel.classList.remove('moving');
        isAnimating = false;
    }

    function onEnd(event) {
        if (
            event.target === carousel &&
            event.propertyName === 'transform'
        ) {
            finish();
        }
    }

    carousel.addEventListener('transitionend', onEnd);

    // Start the animation
    carousel.style.transition =
        `transform ${animationDuration}ms ${animationEasing}`;

    carousel.style.transform = `translateX(${end}px)`;

    fallback = setTimeout(finish, animationDuration + 100);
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

// Clickable side images
carousel.addEventListener('click', event => {
    if (isAnimating) return;

    const slide = event.target.closest('.slide');
    const slides = [...carousel.querySelectorAll('.slide')];
    const index = slides.indexOf(slide);

    if (index === 0) moveSlide(-1);
    if (index === 2) moveSlide(1);
});
