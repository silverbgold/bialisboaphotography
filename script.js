// ===== Portfolio photos =====
// Add or swap photos here. Put the files in the images/ folder.
// category must match a filter button in index.html: weddings, maternity, portraits, family
// position (optional) picks which part of a photo its tile shows, e.g. "0% 50%" for the left side
// featured: true puts a photo in the "All" tab (keep it to one or two per category)
const photos = [
  { src: "images/wedding-robe-twirl.jpg",     category: "weddings",  alt: "Bride twirling in a sheer white robe in her suite", featured: true },
  { src: "images/wedding-vows-letter.jpg",    category: "weddings",  alt: "Bride writing her vows while her hair is styled", featured: true },
  { src: "images/wedding-makeup-close.jpg",   category: "weddings",  position: "0% 50%",  alt: "Bride doing her makeup at the vanity on the wedding morning" },
  { src: "images/wedding-ring-pillow.jpg",    category: "weddings",  alt: "Bride tying the wedding rings onto a lace ring pillow" },
  { src: "images/wedding-kiss.jpg",           category: "weddings",  alt: "Groom kissing the bride's forehead under the trees" },
  { src: "images/portrait-laugh.jpg",         category: "portraits", alt: "Gaby laughing among green leaves", featured: true },
  { src: "images/maternity-couple.jpg",       category: "maternity", alt: "Expecting couple embracing by the lake", featured: true },
  { src: "images/wedding-rings-exchange.jpg", category: "weddings",  alt: "Bride and groom exchanging rings at the altar" },
  { src: "images/maternity-family.jpg",       category: "maternity", alt: "Family cuddling the baby bump by the water" },
  { src: "images/family-lakeside.jpg",        category: "family",    alt: "Family of three smiling on a blanket by the pond", featured: true },
  { src: "images/portrait-gazebo.jpg",        category: "portraits", alt: "Smiling portrait of Gaby in a white gazebo" },
  { src: "images/wedding-aisle.jpg",          category: "weddings",  alt: "Bride walking down the garden aisle" },
  { src: "images/maternity-heart.jpg",        category: "maternity", alt: "Hands forming a heart over the bump" },
  { src: "images/family-cheek-kiss.jpg",      category: "family",    alt: "Husband kissing his wife on the cheek beside the water", featured: true },
  { src: "images/portrait-tree-peek.jpg",     category: "portraits", alt: "Gaby peeking out from behind a tree trunk" },
  { src: "images/wedding-rings.jpg",          category: "weddings",  alt: "Close-up of the couple's hands and gold wedding bands" },
  { src: "images/maternity-umbrella.jpg",     category: "maternity", alt: "Couple laughing under a clear umbrella by the lake", featured: true },
  { src: "images/family-picnic.jpg",          category: "family",    alt: "Parents and son sitting together on the grass among flowers" },
  { src: "images/portrait-bench.jpg",         category: "portraits", alt: "Gaby relaxed on a park bench, smiling at the camera", featured: true },
  { src: "images/wedding-dance.jpg",          category: "weddings",  alt: "Newlyweds dancing as family cheers" },
  { src: "images/maternity-walk.jpg",         category: "maternity", alt: "Black-and-white photo of a family walking hand in hand through the woods" },
  { src: "images/family-garden.jpg",          category: "family",    alt: "Family standing in front of pink flower beds" },
  { src: "images/portrait-tree-smile.jpg",    category: "portraits", alt: "Gaby leaning against a tree with a big smile" },
  { src: "images/wedding-family.jpg",         category: "weddings",  alt: "Wedding family portrait in front of the floral arch" },
  { src: "images/maternity-lakeside.jpg",     category: "maternity", alt: "Mother-to-be relaxing on a blanket by the lake" },
  { src: "images/wedding-arrival.jpg",        category: "weddings",  alt: "Bride arriving on the arm of her escort" },
  { src: "images/family-pond-couple.jpg",     category: "family",    alt: "Couple holding hands and smiling at each other by the pond" },
  { src: "images/portrait-glance.jpg",        category: "portraits", alt: "Gaby glancing over her shoulder on a gazebo bench" },
  { src: "images/wedding-ring-bearer.jpg",    category: "weddings",  alt: "Little ring bearer carrying the ring pillow" },
  { src: "images/family-hand-in-hand.jpg",    category: "family",    alt: "Couple holding hands among the garden flowers" },
];

const labels = { weddings: "Wedding", maternity: "Maternity", portraits: "Portrait", family: "Family" };

// ===== Build gallery =====
const gallery = document.getElementById("gallery");
gallery.innerHTML = photos
  .map(
    (p, i) => `
    <figure class="gallery-item" data-category="${p.category}" data-featured="${p.featured ? "yes" : "no"}" data-index="${i}">
      <img src="${p.src}" alt="${p.alt}" loading="lazy"${p.position ? ` style="object-position: ${p.position}"` : ""} />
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
    applyFilter(btn.dataset.filter);
  })
);
function applyFilter(f) {
  gallery.querySelectorAll(".gallery-item").forEach((item) => {
    const show = f === "all" ? item.dataset.featured === "yes" : item.dataset.category === f;
    item.classList.toggle("hidden", !show);
  });
}
applyFilter("all");

// ===== Lightbox =====
const lightbox = document.getElementById("lightbox");
const lbImg = lightbox.querySelector("img");
let current = 0;

const visibleIndexes = () =>
  [...gallery.querySelectorAll(".gallery-item:not(.hidden)")].map((el) => +el.dataset.index);

function openLightbox(i) {
  current = i;
  lbImg.src = photos[i].src;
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
  window.location.href = `mailto:bialisboasiq@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById("form-note").textContent = "Thank you! Your email app should open with your message ready to send.";
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
