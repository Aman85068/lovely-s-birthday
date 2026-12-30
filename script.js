// EDIT HERE: put photos in a "photos" folder, then change names and captions
const MEMORIES = [
  ['photos/1.jpg', 'Where it all began 🤍'],
  ['photos/2.jpg', 'Woh random baatein'],
  ['photos/3.jpg', 'Peak silliness ✌️'],
  ['photos/4.jpg', 'Ek favourite yaad'],
  ['photos/5.jpg', 'Badle hum, yaadein wahi'],
  ['photos/6.jpg', 'Five years, and grateful ♡']
];

const $ = s => document.querySelector(s);
const screens = [...document.querySelectorAll('.screen')];
const music = $('#music');
let current = 0;

function toast(text) {
  $('#toast').textContent = text;
  setTimeout(() => $('#toast').textContent = '', 3500);
}

function show(i) {
  current = i;
  screens.forEach((s, n) => s.classList.toggle('active', n === i));
  $('nav').hidden = i === 0;
  $('#nextBtn').style.visibility = i === screens.length - 1 ? 'hidden' : 'visible';
  $('#count').textContent = `${i + 1} / ${screens.length}`;
  scrollTo(0, 0);
  if (i === 1) burst(innerWidth / 2, innerHeight / 3, 120);
  if (i === 1) for (let n = 0; n < 10; n++) floater('🎈', n * 300);
}

/* Music: starts only after a tap */
const playMusic = () => music.play().catch(() => toast('Add your song as music.mp3 to hear music.'));
$('#musicBtn').onclick = () => music.paused ? playMusic() : music.pause();
$('#openBtn').onclick = () => { playMusic(); show(1); };
$('#nextBtn').onclick = () => show(current + 1);
$('#backBtn').onclick = () => show(current - 1);

/* Love cards: tap to flip between title and message */
document.querySelectorAll('.cards button').forEach(card => {
  const title = card.textContent;
  card.onclick = () => {
    card.textContent = card.classList.toggle('open') ? card.dataset.msg : title;
  };
});

/* Memory book: tap a frame to preview a photo (preview is not saved) */
MEMORIES.forEach(([src, caption]) => {
  const fig = document.createElement('figure');
  fig.className = 'polaroid';
  fig.innerHTML = `<label class="photo">📷 Add our photo<input type="file" accept="image/*" hidden></label><figcaption contenteditable="true">${caption}</figcaption>`;
  const frame = fig.querySelector('.photo');
  const addImage = url => {
    frame.querySelector('img')?.remove();
    const img = new Image();
    img.alt = caption;
    img.onerror = () => img.remove();
    img.src = url;
    frame.append(img);
  };
  addImage(src);
  fig.querySelector('input').onchange = e => {
    if (e.target.files[0]) addImage(URL.createObjectURL(e.target.files[0]));
  };
  $('#album').append(fig);
});

/* Floating hearts and stars */
function floater(symbol, delay = 0) {
  setTimeout(() => {
    const el = document.createElement('span');
    el.className = 'float';
    el.textContent = symbol;
    el.style.left = Math.random() * 90 + '%';
    el.style.fontSize = 14 + Math.random() * 22 + 'px';
    document.body.append(el);
    setTimeout(() => el.remove(), 8000);
  }, delay);
}
setInterval(() => floater(['♥', '✦', '♡'][Math.random() * 3 | 0]), 1100);

/* Confetti and fireworks on canvas */
const canvas = $('#fx'), ctx = canvas.getContext('2d');
let bits = [], running = false;
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener('resize', resize);
resize();

function burst(x, y, count = 90) {
  const colors = ['#e56b8c', '#f2c14e', '#a63d5b', '#f6a5b5', '#b98ad9'];
  for (let n = 0; n < count; n++) {
    const a = Math.random() * 6.28, v = Math.random() * 6 + 1;
    bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 100, c: colors[n % 5] });
  }
  if (!running) { running = true; draw(); }
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  bits = bits.filter(b => b.life-- > 0);
  bits.forEach(b => {
    b.x += b.vx; b.y += b.vy; b.vy += 0.07; b.vx *= 0.98;
    ctx.globalAlpha = Math.min(1, b.life / 40);
    ctx.fillStyle = b.c;
    ctx.fillRect(b.x, b.y, 5, 5);
  });
  running = bits.length > 0;
  if (running) requestAnimationFrame(draw);
}

/* Final wish */
$('#wishBtn').onclick = () => {
  $('#lastCake').classList.add('blown');
  $('#wishBtn').hidden = true;
  $('#final').hidden = false;
  for (let n = 0; n < 8; n++)
    setTimeout(() => burst(Math.random() * innerWidth, Math.random() * innerHeight * 0.6), n * 450);
  for (let n = 0; n < 25; n++) floater('❤️', n * 150);
};

$('#replayBtn').onclick = () => {
  $('#lastCake').classList.remove('blown');
  $('#wishBtn').hidden = false;
  $('#final').hidden = true;
  show(0);
};
