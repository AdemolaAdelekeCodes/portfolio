// Dark Mode Toggle
document.getElementById('darkModeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
  });
  
  // Scroll Reveal Animation
  const sections = document.querySelectorAll('section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show-section');
      }
    });
  }, { threshold: 0.1 });
  
  sections.forEach(section => {
    section.classList.add('hidden-section');
    observer.observe(section);
  });
  
  // Form Validation
  document.querySelector('form').addEventListener('submit', function(e) {
    const name = this.querySelector('input[type="text"]');
    const email = this.querySelector('input[type="email"]');
    const message = this.querySelector('textarea');
  
    if (!name.value || !email.value || !message.value) {
      e.preventDefault();
      alert("Please fill in all fields.");
    }
  });