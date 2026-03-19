// COUNTDOWN TIMER
function startCountdown() {
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!hoursEl || !minutesEl || !secondsEl) return;

    let hours = parseInt(hoursEl.textContent);
    let minutes = parseInt(minutesEl.textContent);
    let seconds = parseInt(secondsEl.textContent);

    setInterval(function() {
        seconds--;
        if (seconds < 0) {
            seconds = 59;
            minutes--;
            if (minutes < 0) {
                minutes = 59;
                hours--;
                if (hours < 0) {
                    hours = 23;
                    minutes = 59;
                    seconds = 59;
                }
            }
        }

        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }, 1000);
}

// FAQ TOGGLE
function toggleFAQ(button) {
    const faqItem = button.parentElement;
    faqItem.classList.toggle('active');
}

// SCROLL TO OFFERS
function scrollToOffers() {
    const offersSection = document.getElementById('offers');
    if (offersSection) {
        offersSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ADD TO CART
function addToCart(quantity) {
    let prices = {
        1: 34990,
        2: 69990,
        3: 79900
    };

    let names = {
        1: '1 SmartRing Pro',
        2: '2 SmartRing Pro',
        3: '3 SmartRing Pro'
    };

    alert(`${names[quantity]} agregado al carrito. Total: $${prices[quantity].toLocaleString()}`);
}

// INITIALIZE
document.addEventListener('DOMContentLoaded', function() {
    startCountdown();
});
