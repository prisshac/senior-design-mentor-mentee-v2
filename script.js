// ============================================================
// SITE SEMESTER SETTINGS
// Change ONLY this one line when a new semester begins.
// Examples: "Spring 2027", "Fall 2027", "Spring 2028"
// The site automatically calculates the following semester.
// ============================================================
const CURRENT_TERM = "Spring 2027";

function getNextTerm(term) {
  const match = term.trim().match(/^(Fall|Spring)\s+(\d{4})$/i);
  if (!match) return "the next semester";

  const season = match[1].toLowerCase();
  const year = Number(match[2]);

  return season === "fall"
    ? `Spring ${year + 1}`
    : `Fall ${year}`;
}

const NEXT_TERM = getNextTerm(CURRENT_TERM);

document.querySelectorAll('[data-current-term]').forEach(el => {
  el.textContent = CURRENT_TERM;
});

document.querySelectorAll('[data-next-term]').forEach(el => {
  el.textContent = NEXT_TERM;
});

const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// Let readers move through testimonials at their own pace.
document.querySelectorAll('[data-quote-carousel]').forEach(carousel => {
  const slides = [...carousel.querySelectorAll('.quote-slides > figure')];
  const controls = carousel.querySelector('[data-quote-controls]');
  const previous = carousel.querySelector('[data-quote-prev]');
  const next = carousel.querySelector('[data-quote-next]');
  const position = carousel.querySelector('[data-quote-position]');
  if (slides.length < 2 || !controls || !previous || !next || !position) return;

  let current = 0;
  function showQuote(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    position.textContent = `${current + 1} / ${slides.length}`;
  }

  previous.addEventListener('click', () => showQuote(current - 1));
  next.addEventListener('click', () => showQuote(current + 1));
  showQuote(0);
  carousel.classList.add('is-enhanced');
  controls.hidden = false;
});
