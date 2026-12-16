// Small, framework-free interactions for Hari's portfolio.
document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const themeButton = document.querySelector('.theme-toggle');
  const backToTop = document.querySelector('.back-to-top');
  const sections = document.querySelectorAll('main section[id]');

  // Open and close the mobile navigation.
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
  }));

  // Let visitors switch themes. Remember their choice in this browser.
  const savedTheme = localStorage.getItem('hari-portfolio-theme');
  if (savedTheme === 'light') document.body.classList.add('light-theme');
  updateThemeButton();
  themeButton.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    localStorage.setItem('hari-portfolio-theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
    updateThemeButton();
  });
  function updateThemeButton() {
    const isLight = document.body.classList.contains('light-theme');
    themeButton.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    themeButton.title = isLight ? 'Switch to dark theme' : 'Switch to light theme';
    themeButton.querySelector('.theme-icon').textContent = isLight ? '☾' : '☼';
  }

  // Reveal content as it enters the viewport; use a visible fallback for older browsers.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  // Highlight the nav item for the section currently in view.
  const navAnchors = document.querySelectorAll('.nav-links a');
  const activeObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(anchor => anchor.classList.toggle('active', anchor.getAttribute('href') === `#${entry.target.id}`));
    }
  }), { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(section => activeObserver.observe(section));

  // A gentle rotating introduction, with a reduced-motion preference check.
  const phrases = ['a BCA student', 'learning by building', 'curious about code'];
  const typedText = document.getElementById('typed-text');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let phraseIndex = 0;
    window.setInterval(() => {
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typedText.textContent = phrases[phraseIndex];
    }, 2600);
  }

  // Back-to-top button appears after the visitor scrolls down.
  window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 500), { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Download a starter résumé text file because no personal résumé was supplied.
  document.querySelector('.resume-download').addEventListener('click', event => {
    event.preventDefault();
    const resume = `HARI KRISHNAN\nBCA 1st-Year Student | JAIN University, Kochi\n\nABOUT\n[Write a short introduction about yourself.]\n\nEDUCATION\nBachelor of Computer Applications (BCA) — Year 1\nJAIN University, Kochi\nExpected graduation: [Add year]\n\nSKILLS\n[Keep only technologies and skills you have actually learned.]\n\nPROJECTS\n[Add project name, what it does, technologies, and repository/demo link.]\n\nACHIEVEMENTS & CERTIFICATIONS\n[Add genuine milestones with dates and proof links.]\n\nCONTACT\nEmail: [Add email] | GitHub: [Add profile URL] | LinkedIn: [Add profile URL]\n`;
    const file = new Blob([resume], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(file);
    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download = 'hari-krishnan-resume-template.txt';
    downloadLink.click();
    URL.revokeObjectURL(url);
  });

  // Certificate placeholders open a small preview dialog.
  const dialog = document.querySelector('.toast');
  const dialogMessage = document.querySelector('.toast-message');
  const closeDialog = () => {
    dialog.classList.remove('open');
    dialog.setAttribute('aria-hidden', 'true');
  };
  document.querySelectorAll('.certificate-card').forEach(card => card.addEventListener('click', () => {
    dialogMessage.textContent = card.dataset.certificate;
    dialog.classList.add('open');
    dialog.setAttribute('aria-hidden', 'false');
    dialog.querySelector('.toast-close').focus();
  }));
  dialog.querySelector('.toast-close').addEventListener('click', closeDialog);
  dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeDialog(); });

  // Validate the contact form and prepare an email in the visitor's email app.
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      status.textContent = 'Please complete each field with valid information.';
      status.classList.add('error');
      return;
    }
    const recipient = 'your.email@example.com'; // Replace with your real email address.
    if (recipient.includes('your.email')) {
      status.textContent = 'Add your email address in index.html and script.js to enable this email action.';
      status.classList.add('error');
      return;
    }
    const subject = encodeURIComponent(form.elements.subject.value);
    const body = encodeURIComponent(`From: ${form.elements.name.value} (${form.elements.email.value})\n\n${form.elements.message.value}`);
    status.textContent = 'Opening your email app. This site does not send or store messages.';
    status.classList.remove('error');
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });

  document.getElementById('year').textContent = new Date().getFullYear();
});
