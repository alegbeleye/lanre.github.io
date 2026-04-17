const coverPage = document.getElementById("cover-page");
const mask = document.getElementById("mask");
const aboutText = document.getElementById("mask-text");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let pos = { x: mouse.x, y: mouse.y };
let velocity = { x: 0, y: 0 };

// Spring parameters
const stiffness = 0.1;
const damping = 0.8;

let coverInView = true;
if (coverPage && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      coverInView = entries[0].isIntersecting;
    },
    { threshold: 0 },
  );
  io.observe(coverPage);
}

function animate() {
  if (reducedMotion.matches) return;

  let dx = mouse.x - pos.x;
  let dy = mouse.y - pos.y;

  velocity.x += dx * stiffness;
  velocity.y += dy * stiffness;

  velocity.x *= damping;
  velocity.y *= damping;

  pos.x += velocity.x;
  pos.y += velocity.y;

  if (mask) {
    const maskSize = parseInt(getComputedStyle(mask).maskSize, 10) || 50;
    mask.style.maskPosition = `${pos.x - maskSize / 2}px ${
      pos.y - maskSize / 2
    }px`;
  }

  requestAnimationFrame(animate);
}

if (!reducedMotion.matches) {
  requestAnimationFrame(animate);
}

// Restart the loop if the user toggles their motion preference mid-session
reducedMotion.addEventListener?.("change", (e) => {
  if (!e.matches) requestAnimationFrame(animate);
});

if (aboutText && mask) {
  aboutText.addEventListener("mouseover", () => mask.classList.add("active"));
  aboutText.addEventListener("mouseleave", () =>
    mask.classList.remove("active"),
  );
  aboutText.addEventListener("focus", () => mask.classList.add("active"));
  aboutText.addEventListener("blur", () => mask.classList.remove("active"));
}

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;

  // Skip the parallax write when the cover card isn't in view or motion is reduced.
  if (coverPage && coverInView && !reducedMotion.matches) {
    coverPage.style.backgroundPosition = `${-mouse.x}px ${-mouse.y}px`;
  }
});
