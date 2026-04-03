// Generate floating particles
function createParticles() {
    var particlesContainer = document.querySelector('.particles');
    for (var i = 0; i < 25; i++) {
        var particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = (Math.random() * 16 + 4) + 'px';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}
createParticles();

// Eye toggle
var eyeToggle = document.getElementById('eyeToggle');
var passwordInput = document.getElementById('password');
var isPasswordVisible = false;

eyeToggle.addEventListener('click', function() {
    isPasswordVisible = !isPasswordVisible;
    passwordInput.type = isPasswordVisible ? 'text' : 'password';
    eyeToggle.textContent = isPasswordVisible ? '🙈' : '👁';
});

// Login functionality
var loginForm = document.getElementById('loginForm');
var loginSection = document.getElementById('login');
var mainSection = document.getElementById('main');
var usernameInput = document.getElementById('username');
var errorMsg = document.getElementById('errorMsg');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    var username = usernameInput.value.trim();
    var password = passwordInput.value.trim();
    
    // Exact match required
    if (username === 'Mazen' && password === '2025/6/16') {
        // Success: transition to main
        loginSection.classList.add('fade-out');
        setTimeout(function() {
            loginSection.style.display = 'none';
            mainSection.style.display = 'block';
            mainSection.classList.add('fade-in');
        }, 800);
    } else {
        // Error: show styling and message
        usernameInput.classList.add('error');
        passwordInput.classList.add('error');
        errorMsg.style.display = 'block';
        
        // Clear after 3s
        setTimeout(function() {
            usernameInput.classList.remove('error');
            passwordInput.classList.remove('error');
            errorMsg.style.display = 'none';
            usernameInput.value = '';
            passwordInput.value = '';
            passwordInput.type = 'password';
            eyeToggle.textContent = '👁';
            isPasswordVisible = false;
        }, 3000);
    }
});
