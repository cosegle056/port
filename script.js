document.addEventListener("DOMContentLoaded", function() {
    var typed = new Typed("#text_header", {
        strings: ['welcome to my portfolio!'],
        typeSpeed: 40,
        cursorChar: '',
        
    });
});
document.addEventListener("DOMContentLoaded", function() {
    var typed = new Typed("#text_header1", {
        strings: ['welcome to my portfolio!'],
        typeSpeed: 40,
        cursorChar: '',
        startDelay: 1500,
        
    });
});




let back_photo=document.querySelector(".back_photo");
let box_web = document.querySelector(".box_web");
let after= document.querySelector(".after");
let before= document.querySelector(".before");

let images = [
    "other/img/web/web1.png",
    "other/img/web/web2.png"
];
let currentImage = 0;
box_web.style.backgroundImage = `url(${images[currentImage]})`;
back_photo.style.backgroundImage = `url(${images[currentImage]})`;

function changeImage(newIndex) {
    
    box_web.classList.remove("animate");
    void box_web.offsetWidth; 
    box_web.classList.add("animate");

    
    back_photo.classList.remove("fade-in");
    back_photo.classList.add("fade-out");

    
    setTimeout(() => {
        currentImage = (newIndex + images.length) % images.length;

        
        box_web.style.backgroundImage = `url(${images[currentImage]})`;
        back_photo.style.backgroundImage = `url(${images[currentImage]})`;

        
        back_photo.classList.remove("fade-out");
        back_photo.classList.add("fade-in");
    }, 500);
}



after.addEventListener("click", function () {
    changeImage(currentImage + 1);
});


before.addEventListener("click", function () {
    changeImage(currentImage - 1);
});

let grid= document.querySelector(".grid");
setTimeout(() =>  {
    grid.style.backgroundPosition = "100% 100%";
}, );




document.addEventListener("DOMContentLoaded", () => {
  const blocks = document.querySelectorAll(".block");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      } else {
        entry.target.classList.remove("show"); // إذا تريد يختفي عند الخروج
      }
    });
  }, { threshold: 0.2 }); // يبدأ الأنيميشن لما 20% من العنصر تظهر

  blocks.forEach(block => observer.observe(block));
});

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('liks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});



