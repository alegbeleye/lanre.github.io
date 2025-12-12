const coverPage = document.getElementById("cover-page");
const mask = document.getElementById("mask");
const aboutText = document.getElementById("mask-text");
const cards = document.getElementsByClassName("card");

let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let pos = { x: mouse.x, y: mouse.y };
let velocity = { x: 0, y: 0 };

// Spring parameters
const stiffness = 0.1; // how strongly it pulls toward target
const damping = 0.8; // how much it slows down

function animate() {
  // Hooke’s law approximation
  let dx = mouse.x - pos.x;
  let dy = mouse.y - pos.y;

  velocity.x += dx * stiffness;
  velocity.y += dy * stiffness;

  velocity.x *= damping;
  velocity.y *= damping;

  pos.x += velocity.x;
  pos.y += velocity.y;

  let cStyles = getComputedStyle(mask);
  csx = parseInt(cStyles.width, 10);
  csy = parseInt(cStyles.height, 10);
  let maskSize = cStyles.maskSize.substring(0, cStyles.maskSize.length - 2);
  mask.style.maskPosition = `${pos.x - maskSize / 2}px ${
    pos.y - maskSize / 2
  }px`;
  requestAnimationFrame(animate);
}

animate();

// Make mask follow cursor
aboutText.addEventListener("mouseover", () => {
  mask.classList.add("active");
});

aboutText.addEventListener("mouseleave", () => {
  mask.classList.remove("active");
});

for (let i = 0; i < cards.length; i++) {
  cards[i].style.top = `calc(10px + ${i * 25}px)`;
}

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  // Apply inverse movement to background
  coverPage.style.backgroundPosition = `${-mouse.x}px ${-mouse.y}px`;
});
