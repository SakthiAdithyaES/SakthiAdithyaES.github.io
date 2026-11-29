// Typing effect for hero role line
const roles = [
  "AI & ML Enthusiast",
  "Aspiring Software Developer",
  "Python • Java • SQL",
  "NLP & GenAI Builder",
];
const typedEl = document.getElementById("typed");
let roleIdx = 0, charIdx = 0, deleting = false;

function tick() {
  const current = roles[roleIdx];
  typedEl.textContent = current.slice(0, charIdx);
  if (!deleting) {
    if (charIdx < current.length) { charIdx++; setTimeout(tick, 70); }
    else { deleting = true; setTimeout(tick, 1800); }
  } else {
    if (charIdx > 0) { charIdx--; setTimeout(tick, 35); }
    else { deleting = false; roleIdx = (roleIdx + 1) % roles.length; setTimeout(tick, 350); }
  }
}
tick();

// Reveal sections on scroll
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
  { threshold: 0.12 }
);
document.querySelectorAll(".section").forEach((s) => observer.observe(s));
