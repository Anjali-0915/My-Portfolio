// Mobile menu
const burger = document.getElementById('burger');
const links = document.getElementById('links');
burger.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
links.addEventListener('click', () => links.classList.remove('open'));

// Typing effect
const words = ['Full Stack Developer', 'Web Developer', 'Problem Solver'];
let w = 0, c = 0, deleting = false;
const typed = document.getElementById('typed');
(function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!deleting && c === word.length) { deleting = true; return setTimeout(type, 1500); }
  if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; }
  c += deleting ? -1 : 1;
  setTimeout(type, deleting ? 45 : 90);
})();

// Skill bars fill when visible
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.w + '%';
      barObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.fill').forEach(f => barObserver.observe(f));

// Highlight the current section in the menu
const navLinks = document.querySelectorAll('.links a');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(s => navObserver.observe(s));

// Contact form opens the visitor's email app
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('n').value;
  const email = document.getElementById('e').value;
  const message = document.getElementById('m').value;
  location.href = 'mailto:anjalivishwa2242@gmail.com?subject=' +
    encodeURIComponent('Portfolio message from ' + name) +
    '&body=' + encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')');
  document.getElementById('msg').textContent = 'Opening your email app. Thank you for reaching out!';
});

document.getElementById('yr').textContent = new Date().getFullYear();