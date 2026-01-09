// Custom Cursor
const cursor = document.querySelector(".cursor");
const cursorFollower = document.querySelector(".cursor-follower");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
  cursorFollower.style.left = e.clientX + "px";
  cursorFollower.style.top = e.clientY + "px";
});

// Parallax Effect on Stickers
const stickers = document.querySelectorAll(".sticker");
document.addEventListener("mousemove", (e) => {
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;

  stickers.forEach((sticker, index) => {
    const speed = (index + 1) * 20;
    const x = (mouseX - 0.5) * speed;
    const y = (mouseY - 0.5) * speed;
    sticker.style.transform = `translate(${x}px, ${y}px)`;
  });
});

// Animated Counter
const counters = document.querySelectorAll(".stat-number");
const speed = 200;

const animateCounter = (counter) => {
  const target = +counter.getAttribute("data-target");
  const increment = target / speed;

  const updateCount = () => {
    const count = +counter.innerText;
    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 10);
    } else {
      counter.innerText = target + "+";
    }
  };

  updateCount();
};

// Intersection Observer for Counter Animation
const observerOptions = {
  threshold: 0.5,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      animateCounter(counter);
      observer.unobserve(counter);
    }
  });
}, observerOptions);

counters.forEach((counter) => {
  observer.observe(counter);
});
