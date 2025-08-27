// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Tilt effect
const cards = document.querySelectorAll('.tilt-card');

cards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0) rotateY(0) scale(1)';
  });

  card.addEventListener('touchstart', () => {
    card.style.transform = 'rotateX(5deg) rotateY(5deg) scale(1.05)';
    card.style.transition = 'transform 0.3s ease';
  });

  card.addEventListener('touchend', () => {
    card.style.transform = 'rotateX(0) rotateY(0) scale(1)';
    card.style.transition = 'transform 0.3s ease';
  });
});
