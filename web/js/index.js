const hero = document.querySelector('.hero');
const backgrounds = [
  './upload/images/1.jpg',
  './upload/images/2.jpg',
  './upload/images/3.jpg',
  './upload/images/4.jpg',
  './upload/images/5.jpg'
];
let index = 0;

function changeBackground() {
  const nextBg = backgrounds[index];
  const img = new Image();
  img.src = nextBg;

  img.onload = () => {
    hero.style.transition = 'opacity 1s ease-in-out'; // Animasi fade
    hero.style.opacity = 0; // Fade-out

    setTimeout(() => {
      hero.style.background = `url(${nextBg}) no-repeat center center/cover`;
      hero.style.backgroundSize = 'cover';
      hero.style.opacity = 1; // Fade-in
    }, 1000); // Tunggu sampai fade-out selesai
  };

  index = (index + 1) % backgrounds.length;
}

changeBackground();
setInterval(changeBackground, 6000); // Ganti background tiap 6 detik