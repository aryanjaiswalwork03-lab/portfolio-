const navLinks = document.querySelectorAll('#navbar nav a');
const sectionIds = ['about', 'skills', 'education', 'portfolio'];
const sections = sectionIds.map(id => document.getElementById(id));

function updateActiveNav() {
  const scrollPos = window.scrollY + 180;

  for (const section of sections) {
    if (!section) continue;
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;

    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${section.id}`);
      });
      break;
    }
  }
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  });
});

window.addEventListener('scroll', updateActiveNav);
window.addEventListener('load', updateActiveNav);
