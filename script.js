const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let current = 0;
const total = slides.length;

function updateSlides() {
    slides.forEach(slide => slide.className = 'slide');

    const left2 = (current - 2 + total) % total;
    const left1 = (current - 1 + total) % total;
    const right1 = (current + 1) % total;
    const right2 = (current + 2) % total;

    slides[current].classList.add('active');
    slides[left1].classList.add('left1');
    slides[left2].classList.add('left2');
    slides[right1].classList.add('right1');
    slides[right2].classList.add('right2');
}

prevBtn.addEventListener('click', () => {
    current = (current - 1 + total) % total;
    updateSlides();
    resetauto();
});

nextBtn.addEventListener('click', () => {
    current = (current + 1) % total;
    updateSlides();
    resetauto();
});

let interval = setInterval(() => {
    current = (current + 1) % total
    updateSlides();
}, 3000);


function resetauto() {
    clearInterval(interval);
    interval = setInterval(() => {
    current = (current + 1) % total
    updateSlides();
    }, 3000)
}


const stage = document.querySelector('.stage');
stage.addEventListener('mouseenter', () => clearInterval(interval));
stage.addEventListener('mouseleave', () => resetauto());



updateSlides();

