document.addEventListener('DOMContentLoaded', function() {
  function animateServiceCards() {
    const cards = document.querySelectorAll('#services-cards .service-card');
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80 && rect.bottom > 0) {
        setTimeout(() => card.classList.add('animate'), index * 125);
      }
    });
  }

  function animateServiceBlock() {
    const section = document.getElementById('services-block');
    if (!section) return;

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80 && rect.bottom > 0) {
      section.classList.add('animate');
    }
  }

  function animateClientsBlock() {
    const section = document.getElementById('clients-block');
    if (!section) return;

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80 && rect.bottom > 0) {
      section.classList.add('animate');
    }
  }

  function animateClientCards() {
    const cards = document.querySelectorAll('#clients-cards .client-card');
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80 && rect.bottom > 0) {
        setTimeout(() => card.classList.add('animate'), index * 125);
      }
    });
  }

  window.addEventListener('scroll', function() {
    animateServiceBlock();
    animateServiceCards();
    animateClientsBlock();
    animateClientCards();
  });

  animateServiceBlock();
  animateServiceCards();
  animateClientsBlock();
  animateClientCards();
});
