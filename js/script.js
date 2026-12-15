// 1. Greeting message based on the visitor's local time
const hour = new Date().getHours();
const part = hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
document.getElementById('greeting').textContent = 'Good ' + part + '!';

// 2. Contact form: validate, then thank the user
document.getElementById('contact-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !message) {
    alert('Please fill in your name and message.');
    return;
  }
  alert('Thank you for contacting me, ' + name + '!');
  this.reset();
});

// 3. Highlight the navigation button of the section being viewed
const links = document.querySelectorAll('[data-link]');
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      links.forEach(function (l) {
        l.classList.toggle('active', l.dataset.link === entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(function (s) { observer.observe(s); });

// 4. Drifting particle background that gently avoids the mouse
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
const mouse = { x: -999, y: -999 };
let dots = [];
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.min(220, Math.floor(canvas.width * canvas.height / 7000));
  dots = Array.from({ length: count }, function () {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.4 + 0.3,
      green: Math.random() < 0.3
    };
  });
}
window.addEventListener('resize', resize);
window.addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach(function (d) {
    const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy);
    if (dist < 120 && dist > 0) { d.x += dx / dist * 1.5; d.y += dy / dist * 1.5; }
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0) d.x = canvas.width; if (d.x > canvas.width) d.x = 0;
    if (d.y < 0) d.y = canvas.height; if (d.y > canvas.height) d.y = 0;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = d.green ? 'rgba(182,243,107,.7)' : 'rgba(255,255,255,.5)';
    ctx.fill();
  });
  if (!still) requestAnimationFrame(draw);
}
resize();
draw();
