document.addEventListener("DOMContentLoaded", function () {
  const nav = document.querySelector(".navbar");
  if (nav) {
    setTimeout(() => nav.classList.add("navbar-loaded"), 80);

    window.addEventListener("scroll", function () {
      if (window.scrollY > 70) {
        nav.classList.add("shrink");
      } else {
        nav.classList.remove("shrink");
      }
    });
  }

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar .nav-link");

  function updateActiveLink() {
    const scrolled = window.pageYOffset + 110;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      if (scrolled >= top && scrolled < top + height) {
        navLinks.forEach((link) => {
          const linkHref = link.getAttribute("href");
          link.classList.toggle("active", linkHref === `#${id}`);
        });
      }
    });
  }

  if (sections.length && navLinks.length) {
    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();
  }

  // Footer animation on scroll
  const footer = document.querySelector(".footer");
  if (footer) {
    function checkFooterVisibility() {
      const rect = footer.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        footer.classList.add("footer-visible");
      }
    }
    window.addEventListener("scroll", checkFooterVisibility);
    checkFooterVisibility(); // Check on load
  }
});
function startLiveClock() {
  const timeElement = document.getElementById('live-time');
  const dateElement = document.getElementById('live-date');

  function update() {
    const now = new Date();

    const timeOptions = {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false //
    };

    const dateOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };

    timeElement.textContent = now.toLocaleTimeString(undefined, timeOptions);
    dateElement.textContent = now.toLocaleDateString(undefined, dateOptions);
  }

  setInterval(update, 1000);
  update();
}
document.addEventListener('DOMContentLoaded', startLiveClock);
var map = L.map('map').setView([23.7612068, 90.3719597], 15);


L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="http://127.0.0.1:5501/index.html">Krisno Bormon</a>'
}).addTo(map);


var marker = L.marker([23.7612068, 90.3719597]).addTo(map)
  .bindPopup('BCI Engineering Institute')
  .openPopup();
  
marker.bindPopup("<b>Krisno Bormon</b><br>I am located here!").openPopup();