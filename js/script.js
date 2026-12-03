// Contact form: validate, then thank the user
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

// Dark mode toggle (remembered between visits)
const toggle = document.getElementById('theme-toggle');
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  toggle.textContent = dark ? 'Light Mode' : 'Dark Mode';
}
applyTheme(localStorage.getItem('theme') === 'dark');
toggle.addEventListener('click', function () {
  const dark = !document.body.classList.contains('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  applyTheme(dark);
});
