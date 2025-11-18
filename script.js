let progressBar = document.querySelector('.inner');
let h2 = document.querySelector('h2');
let btn = document.querySelector('button');
let card = document.querySelector('.card');

let width = card.offsetWidth;
let height = card.offsetHeight;

let effectCard = document.querySelector('.shadow');

btn.addEventListener('click', function () {
  let x = 0;
  btn.style.opacity = 0.3;
  btn.style.pointerEvents = 'none';

  let timeInMs = Math.floor(50 + Math.random() * 30);
  console.log('Your file will be downloaded in' + timeInMs / 10 + 's');

  let int = setInterval(function () {
    x++;
    progressBar.style.width = x + '%';
    h2.textContent = x + '%';
  }, timeInMs);
  setTimeout(function () {
    clearInterval(int);
    btn.textContent = 'Downloaded';
  }, timeInMs * 100);
});

card.addEventListener('mousemove', function (e) {
  // console.log(eve.layerX, eve.layerY);
  // let fromLeft = (eve.layerX / width) * 100;
  // let fromTop = (eve.layerY / height) * 100;

  // effectCard.style.background = `radial-gradient(circle at ${fromLeft}% ${fromTop}%, #472a967c 0%, rgba(0, 0, 0, 0) 60% 100%)`;

  /* -------------------------------------------------------------------------- */
  const rect = effectCard.getBoundingClientRect();

  // accurate cursor position relative to the card
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  effectCard.style.opacity = 1; // glow visible while hovering

  // smooth circular radial glow
  effectCard.style.background = `radial-gradient(circle 250px at ${x}px ${y}px, rgba(130, 90, 255, 0.35),transparent 70%)`;

});

card.addEventListener('mouseleave', function () {
  effectCard.style.transition = 'opacity 0.4s ease-out';
  effectCard.style.opacity = 0;
  effectCard.style.background = 'none';
});
