document.addEventListener('DOMContentLoaded', function() {
  function checkSectionVisibility() {
    const sections = ['about-section', 'clients-section', 'skills-section'];
    sections.forEach(sectionId => {
      const section = document.getElementById(sectionId);
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100 && rect.bottom > 100) {
          section.classList.add('animate');
          // Animate progress bars for skills section
          if (sectionId === 'skills-section') {
            const progressBars = section.querySelectorAll('.progress-bar');
            progressBars.forEach(bar => {
              const value = bar.getAttribute('aria-valuenow');
              bar.style.width = value + '%';
            });
          }
        }
      }
    });
  }

  window.addEventListener('scroll', checkSectionVisibility);
  checkSectionVisibility(); // Check on load
});
