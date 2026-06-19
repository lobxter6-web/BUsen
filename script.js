// Toggle Mobile Navigation Menu
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Client Side Login Logic Simulator
function handleLogin(event) {
    event.preventDefault();
    alert("Form submitted! Connection to backend logic happens here.");
}