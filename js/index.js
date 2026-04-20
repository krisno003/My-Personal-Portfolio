// Section animations on scroll
document.addEventListener("DOMContentLoaded", function () {
  const aboutSection = document.querySelector("#about-me");
  const missionSection = document.querySelector("#mission-vision");
  const servicesSection = document.querySelector("#services");
  const testimonialsSection = document.querySelector("#testimonials");

  function checkSectionVisibility() {
    [aboutSection, missionSection, servicesSection, testimonialsSection].forEach(section => {
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          section.classList.add("animate");
        }
      }
    });
  }

  window.addEventListener("scroll", checkSectionVisibility);
  checkSectionVisibility(); // Check on load
});
    