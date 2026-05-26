const cards = document.querySelectorAll(
'.slider-card, .collection-card, .product-card'
);

cards.forEach(card => {

  card.addEventListener('mousemove', e => {

    const rect =
    card.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    card.style.background =
    `radial-gradient(circle at ${x}px ${y}px,
    rgba(56,189,248,0.25),
    transparent 40%)`;

  });

  card.addEventListener('mouseleave', () => {

    card.style.background = 'transparent';

  });

});

const menuBtn =
document.querySelector('.menu-btn');

const navLinks =
document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {

  navLinks.classList.toggle('show-menu');

});



const revealElements =
document.querySelectorAll(
'section, .product-card, .collection-card, .slider-card, .stats-card'
);

window.addEventListener('scroll', revealOnScroll);

function revealOnScroll(){

  const triggerBottom =
  window.innerHeight * 0.85;

  revealElements.forEach(element => {

    const elementTop =
    element.getBoundingClientRect().top;

    if(elementTop < triggerBottom){

      element.classList.add('show-reveal');

    }

  });

}

revealOnScroll();