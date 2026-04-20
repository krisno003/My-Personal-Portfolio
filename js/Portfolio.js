document.addEventListener('DOMContentLoaded', function() {
  function checkPortfolioItems() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100 && rect.bottom > 100) {
        item.classList.add('animate');
      }
    });
  }

  function checkPersonalSection() {
    const section = document.getElementById('personal-portfolio');
    if (!section) return;

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100 && rect.bottom > 100) {
      section.classList.add('animate');
    }
  }

  window.addEventListener('scroll', function() {
    checkPortfolioItems();
    checkPersonalSection();
  });

  checkPortfolioItems(); // Check on load
  checkPersonalSection();

});
