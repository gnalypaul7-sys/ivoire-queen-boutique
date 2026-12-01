const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('show');
});
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('show'));
});
const boutonsFiltre = document.querySelectorAll('.filtre');
const cartes = document.querySelectorAll('#boutique .card');

boutonsFiltre.forEach(btn => {
  btn.addEventListener('click', () => {
    boutonsFiltre.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filtre = btn.dataset.filtre;
    cartes.forEach(carte => {
      if (filtre === 'tout' || carte.dataset.cat === filtre) {
        carte.style.display = 'block';
      } else {
        carte.style.display = 'none';
      }
    });
  });
});
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nom = document.getElementById('nom').value;
  const message = document.getElementById('message').value;
  const texte = `Bonjour Ivoire Queen, je suis ${nom}. ${message}`;
  const url = `https://wa.me/2250586499626?text=${encodeURIComponent(texte)}`;
  window.open(url, '_blank');
});
