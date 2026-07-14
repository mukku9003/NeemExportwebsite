// Vanila JavaScript for interactions
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.classList.add('shadow-md', 'bg-white/98');
    nav.classList.remove('bg-white/95');
  } else {
    nav.classList.remove('shadow-md', 'bg-white/98');
    nav.classList.add('bg-white/95');
  }
});

console.log('Neem Export India site initialized');
