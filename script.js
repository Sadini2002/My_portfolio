// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Contact form (simulation)
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("messageSent").classList.remove("hidden");
  this.reset();
});

var typed= new Typed(".text",{
    strings:["Frontend Developer " ,"Backend developer"],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
});


