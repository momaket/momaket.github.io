/* ===========================
   NAVBAR – BURGER MENU
=========================== */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  burger.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('active');
  });
});

/* ===========================
   NAVBAR – SCROLL SHADOW
=========================== */
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  navbar.style.boxShadow = window.scrollY > 20
    ? '0 4px 24px rgba(58,74,51,0.12)'
    : 'none';
});

/* ===========================
   SCROLL FADE-UP ANIMATION
=========================== */
const fadeEls = document.querySelectorAll(
  '.service-card, .feature-card, .area-badge, .contact-card, .about-stats, .stat'
);

fadeEls.forEach(el => el.classList.add('fade-up'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80 * (entry.target.dataset.delay || 0));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// Stagger children within grids
document.querySelectorAll('.services-grid, .about-features, .contact-cards').forEach(grid => {
  [...grid.children].forEach((child, i) => {
    child.dataset.delay = i;
  });
});

fadeEls.forEach(el => observer.observe(el));

/* ===========================
   LEAFLET MAP
=========================== */
const map = L.map('map', {
  center: [3.1390, 101.6869],
  zoom: 11,
  scrollWheelZoom: false,
});

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  maxZoom: 18,
}).addTo(map);

// Custom marker icon — cat image on top of a pin pointer
const catIcon = L.divIcon({
  className: '',
  html: `
    <div style="display:flex; flex-direction:column; align-items:center;">
      <div style="
        width: 52px;
        height: 52px;
        border-radius: 50%;
        background: white;
        border: 3px solid #3a4a33;
        box-shadow: 0 4px 12px rgba(58,74,51,0.35);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <img src="catmoji.png" style="width:44px; height:44px; object-fit:contain;" />
      </div>
      <div style="
        width: 0; height: 0;
        border-left: 8px solid transparent;
        border-right: 8px solid transparent;
        border-top: 12px solid #3a4a33;
        margin-top: -1px;
      "></div>
    </div>
  `,
  iconSize: [52, 68],
  iconAnchor: [26, 68],
  popupAnchor: [0, -72],
});

const areas = [
  {
    name: 'Kuala Lumpur',
    lat: 3.1390,
    lng: 101.6869,
    desc: 'City centre & surrounding KL zones',
  },
  {
    name: 'Petaling Jaya',
    lat: 3.1073,
    lng: 101.6067,
    desc: 'PJ Old Town, SS, Damansara & more',
  },
  {
    name: 'Cheras',
    lat: 3.0800,
    lng: 101.7400,
    desc: 'Cheras & Hulu Langat corridor',
  },
  {
    name: 'Gombak',
    lat: 3.2300,
    lng: 101.6900,
    desc: 'Gombak, Batu Caves & nearby areas',
  },
];

areas.forEach(area => {
  L.marker([area.lat, area.lng], { icon: catIcon })
    .addTo(map)
    .bindPopup(`
      <div style="font-family: 'Nunito', sans-serif; padding: 4px;">
        <strong style="color: #3a4a33; font-size: 1rem;">${area.name}</strong>
        <p style="margin-top: 4px; font-size: 0.85rem; color: #555;">${area.desc}</p>
      </div>
    `, { maxWidth: 200 });
});

// Draw a soft coverage polygon
const coveragePolygon = L.polygon([
  [3.2500, 101.6500],
  [3.2300, 101.7100],
  [3.1390, 101.7600],
  [3.0600, 101.7600],
  [3.0400, 101.6800],
  [3.0600, 101.5800],
  [3.1200, 101.5700],
  [3.2000, 101.5900],
], {
  color: '#3a4a33',
  fillColor: '#7a9e6e',
  fillOpacity: 0.12,
  weight: 2,
  dashArray: '6, 6',
}).addTo(map);
