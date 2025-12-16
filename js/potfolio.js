
document.querySelectorAll('.wedobox, .wedobox1, .wedobox2, .wedobox3, .wedobox4, .wedobox5')
.forEach(function(box) {
    box.addEventListener('mouseenter', function() {
        document.querySelector('.roadmapbackgd').style.display = 'none';
    });
    box.addEventListener('mouseleave', function() {
        document.querySelector('.roadmapbackgd').style.display = 'block';
    });
});


// Select ALL buttons with class 'contactBtn'
document.querySelectorAll(".contactBtn").forEach(function(btn) {
    btn.addEventListener("click", function() {
        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });
    });
});



// const words = [
//     "web development",
//     "video editing",
//     "cybersecurity",
//     "ios optimization",
//     "software engineering",
//     "data analysis"
// ];

// let wordIndex = 0;
// let letterIndex = 0;
// let currentWord = "";
// let isDeleting = false;

// function typeEffect() {
// currentWord = words[wordIndex];

// if (isDeleting) {
// letterIndex--;
// } else {
// letterIndex++;
// }

// document.getElementById("typing").textContent = currentWord.substring(0, letterIndex);

// let speed = isDeleting ? 80 : 120;

// if (!isDeleting && letterIndex === currentWord.length) {
// speed = 1000; 
// isDeleting = true;
// }

// else if (isDeleting && letterIndex === 0) {
// isDeleting = false;
// wordIndex = (wordIndex + 1) % words.length;
// speed = 500;
// }

// setTimeout(typeEffect, speed);
// }

// typeEffect();

// for developer carousel

// let index = 0;
// const track = document.querySelector('.carousel-track');
// const items = document.querySelectorAll('.carousel-item');

// const visibleSlides = 5; // same number as CSS
// const totalSlides = items.length;

// function slide() {
//     index++;

//     if (index > totalSlides - visibleSlides) {
//         index = 0; // loop back smoothly
//     }

//     track.style.transform = `translateX(-${index * (100 / visibleSlides)}%)`;
// }

// // Slide every 3 seconds
// setInterval(slide, 3000);


// for play button

const video = document.getElementById('myVideo');
    const wrapper = document.getElementById('wrapper');
    const playBtn = document.getElementById('playBtn');

    playBtn.addEventListener('click', () => {
    video.play();
    wrapper.classList.add('playing');
    });

    // Optional: tap again to pause (or remove if you want play-once)
    video.addEventListener('click', () => {
    {
    if (video.paused) {
        video.play();
        wrapper.classList.add('playing');
    } else {
        video.pause();
        wrapper.classList.remove('playing');
    }
}
    });


// Duplicate the 10 cards so the animation loops perfectly forever
const cardsContainer = document.getElementById('cards');
const originalCards = cardsContainer.innerHTML;
cardsContainer.innerHTML += originalCards; // now we have 20 cards → seamless loop

// Duplicate the 10 cards for seamless infinite loop

// const track = document.getElementById('track');
// const cards = track.innerHTML;
// track.innerHTML = cards + cards;




