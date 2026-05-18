const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.15 }
);

revealElements.forEach((el, index) => {
  el.style.transitionDelay = `${index * 70}ms`;
  observer.observe(el);
});

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const headshot = document.getElementById("headshot");
if (headshot) {
  const card = headshot.closest(".photo-card");
  const applyLoaded = () => card && card.classList.add("has-image");
  const applyMissing = () => card && card.classList.remove("has-image");

  if (headshot.complete && headshot.naturalWidth > 0) {
    applyLoaded();
  } else if (headshot.complete) {
    applyMissing();
  } else {
    headshot.addEventListener("load", applyLoaded);
    headshot.addEventListener("error", applyMissing);
  }
}
