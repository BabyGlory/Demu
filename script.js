// JavaScript for GLORY ENTERPRISE

document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const formMessage = document.getElementById('form-message');
    formMessage.textContent = 'Thank you! We’ll get back to you shortly.';
    formMessage.style.color = 'green';
    this.reset();
});