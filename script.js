// ===== Portfolio photos =====
// Replace these with your own images (e.g. "images/wedding-01.jpg").
// category must be one of: weddings, portraits, events
const unsplash = (id) => `https://images.unsplash.com/${id}?w=1200&q=80`;

const photos = [
  { src: unsplash("photo-1519741497674-611481863552"), category: "weddings",  alt: "Bride holding a bouquet in warm light" },
  { src: unsplash("photo-1494790108377-be9c29b29330"), category: "portraits", alt: "Smiling woman in a red sweater" },
  { src: unsplash("photo-1511285560929-80b456fea0bc"), category: "weddings",  alt: "Couple releasing balloons at their wedding" },
  { src: unsplash("photo-1517841905240-472988babdf9"), category: "portraits", alt: "Woman in a denim jacket against a blue wall" },
  { src: unsplash("photo-1529636798458-92182e662485"), category: "weddings",  alt: "Bridal bouquet held against the sky" },
  { src: unsplash("photo-1492684223066-81342ee5ff30"), category: "events",    alt: "Confetti falling over a crowd" },
  { src: unsplash("photo-1531746020798-e6953c6e8e04"), category: "portraits", alt: "Close portrait against a pink backdrop" },
  { src: unsplash("photo-1465495976277-4387d4b0b4c6"), category: "weddings",  alt: "Couple's hands with wedding rings" },
  { src: unsplash("photo-1504196606672-aef5c9cefc92"), category: "events",    alt: "Bunch of colourful balloons" },
  { src: unsplash("photo-1500917293891-ef795e70e1f6"), category: "portraits", alt: "Woman with long wavy hair against a pink wall" },
  { src: unsplash("photo-1606216794074-735e91aa2c92"), category: "weddings",  alt: "Newlyweds walking beneath palm trees" },
];

const labels = { weddings: "Wedding", portraits: "Portrait", events: "Event" };

// ===== Build gallery =====
const gallery = document.getElementById("gallery");
gallery.innerHTML = photos
  .map(
    (p, i) => `
    <figure class="gallery-item" data-category="${p.category}" data-index="${i}">
      <img src="${p.src}" alt="${p.alt}" loading="lazy" />
      <figcaption>${labels[p.category]}</figcaption>
    </figure>`
  )
  .join("");

// ===== Filters =====
const filterButtons = document.querySelectorAll(".filter");
filterButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    gallery.querySelectorAll(".gallery-item").forEach((item) => {
      item.classList.toggle("hidden", f !== "all" && item.dataset.category !== f);
    });
  })
);

// ===== Lightbox =====
const lightbox = document.getElementById("lightbox");
const lbImg = lightbox.querySelector("img");
let current = 0;

const visibleIndexes = () =>
  [...gallery.querySelectorAll(".gallery-item:not(.hidden)")].map((el) => +el.dataset.index);

function openLightbox(i) {
  current = i;
  lbImg.src = photos[i].src.replace("w=1200", "w=2000");
  lbImg.alt = photos[i].alt;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function step(dir) {
  const list = visibleIndexes();
  const pos = list.indexOf(current);
  openLightbox(list[(pos + dir + list.length) % list.length]);
}

gallery.addEventListener("click", (e) => {
  const item = e.target.closest(".gallery-item");
  if (item) openLightbox(+item.dataset.index);
});
lightbox.querySelector(".lb-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lb-prev").addEventListener("click", () => step(-1));
lightbox.querySelector(".lb-next").addEventListener("click", () => step(1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

// ===== Header on scroll =====
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 60);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== Mobile nav =====
const toggle = document.querySelector(".nav-toggle");
toggle.addEventListener("click", () => {
  const open = header.classList.toggle("nav-open");
  toggle.setAttribute("aria-expanded", open);
  document.body.style.overflow = open ? "hidden" : "";
});
document.querySelectorAll(".site-nav a").forEach((a) =>
  a.addEventListener("click", () => {
    header.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  })
);

// ===== Reveal on scroll =====
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ===== Contact form (opens email app) =====
const form = document.getElementById("contact-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const subject = `${d.type} enquiry from ${d.name}`;
  const body = `Name: ${d.name}\nEmail: ${d.email}\nSession: ${d.type}\nDate: ${d.date || "Not set"}\n\n${d.message}`;
  window.location.href = `mailto:hello@bialisboaphotography.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById("form-note").textContent = "Thank you! Your email app should open with your message ready to send.";
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
