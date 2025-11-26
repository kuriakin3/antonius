// Smooth scroll
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// "Back to top" button
window.addEventListener('scroll', function() {
    const backToTopButton = document.getElementById('back-to-top');
    if (window.scrollY > 300) {
        backToTopButton.style.display = 'block';
    } else {
        backToTopButton.style.display = 'none';
    }
});

// Form validation
document.getElementById('reservation-form').addEventListener('submit', function(event) {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    if (!name || !email || !date || !time) {
        alert('Please fill out all fields.');
        event.preventDefault();
        return;
    }

    const selectedDate = new Date(date);
    const today = new Date();
    if (selectedDate < today) {
        alert('Please select a future date.');
        event.preventDefault();
        return;
    }

    alert('Thank you for your reservation. We will contact you soon.');
});