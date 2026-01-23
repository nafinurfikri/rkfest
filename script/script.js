// Scroll Reveal Animation
function reveal() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150; // Trigger 150px sebelum element terlihat

    if (elementTop < windowHeight - elementVisible) {
      element.classList.add("active");
    }
  });
}

// Jalankan fungsi reveal saat scroll
window.addEventListener("scroll", reveal);

// Jalankan sekali saat halaman pertama kali dimuat
reveal();

// Animasi card beruntun saat scroll
function revealCards() {
  // Tujuan Cards
  const tujuanCards = document.querySelectorAll(".tujuan-card");
  revealCardSection(tujuanCards);

  // Target Cards
  const targetCards = document.querySelectorAll(".target-item");
  revealCardSection(targetCards);
}

function revealCardSection(cards) {
  cards.forEach((card, index) => {
    const windowHeight = window.innerHeight;
    const elementTop = card.getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "translateY(0) scale(1)";
      }, index * 150); // Delay 150ms untuk setiap card
    }
  });
}

window.addEventListener("scroll", revealCards);
revealCards(); // Panggil saat load

// Animasi card hover dengan tilt effect (opsional)
const cards = document.querySelectorAll(".tujuan-card, .target-item");

cards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transition = "transform 0.3s ease";
  });

  card.addEventListener("mousemove", function (e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / -10;
    const rotateY = (centerX - x) / -10;

    this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
  });
});

// Animasi untuk timeline items
const timelineItems = document.querySelectorAll(".timeline-item");

function revealTimeline() {
  timelineItems.forEach((item, index) => {
    const windowHeight = window.innerHeight;
    const elementTop = item.getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      setTimeout(() => {
        item.style.opacity = "1";
        item.style.transform = "translateX(0)";
      }, index * 200); // Delay bertahap untuk setiap item
    }
  });
}

// Set initial state untuk timeline items
timelineItems.forEach((item, index) => {
  item.style.opacity = "0";
  item.style.transition = "all 0.6s ease";

  // Item ganjil dari kiri, item genap dari kanan
  if (index % 2 === 0) {
    item.style.transform = "translateX(-50px)";
  } else {
    item.style.transform = "translateX(50px)";
  }
});

window.addEventListener("scroll", revealTimeline);
revealTimeline();

// FAQ Toggle
function toggleFaq(element) {
  const item = element.parentElement;
  const answer = item.querySelector(".faq-answer");

  item.classList.toggle("active");
  item.classList.toggle("reveal");
  answer.classList.toggle("active");
  answer.classList.toggle("reveal");
}

// Roket
function createRocket(containerDiv) {
  let rocket = document.createElement("img");
  rocket.src = "../assets/sticker/roket.png";
  rocket.classList.add("rocket");

  // Dapatkan ukuran container
  let containerRect = containerDiv.getBoundingClientRect();
  let containerWidth = containerRect.width;
  let containerHeight = containerRect.height;

  let startX, startY, cp1X, cp1Y, cp2X, cp2Y, endX, endY, rotation;
  let direction = Math.floor(Math.random() * 4);

  switch (direction) {
    case 0: // Dari bawah ke atas
      startX = Math.random() * containerWidth;
      startY = containerHeight + 50;
      endX = Math.random() * containerWidth;
      endY = -50;
      cp1X = startX + (endX - startX) * 0.3 + Math.random() * 200 - 100;
      cp1Y = startY - (startY - endY) * 0.3;
      cp2X = startX + (endX - startX) * 0.7 + Math.random() * 200 - 100;
      cp2Y = startY - (startY - endY) * 0.7;
      rotation = 0;
      break;
    case 1: // Dari atas ke bawah
      startX = Math.random() * containerWidth;
      startY = -50;
      endX = Math.random() * containerWidth;
      endY = containerHeight + 50;
      cp1X = startX + (endX - startX) * 0.3 + Math.random() * 200 - 100;
      cp1Y = startY + (endY - startY) * 0.3;
      cp2X = startX + (endX - startX) * 0.7 + Math.random() * 200 - 100;
      cp2Y = startY + (endY - startY) * 0.7;
      rotation = 180;
      break;
    case 2: // Dari kiri ke kanan
      startX = -50;
      startY = Math.random() * containerHeight;
      endX = containerWidth + 50;
      endY = Math.random() * containerHeight;
      cp1X = startX + (endX - startX) * 0.3;
      cp1Y = startY + (endY - startY) * 0.3 + Math.random() * 200 - 100;
      cp2X = startX + (endX - startX) * 0.7;
      cp2Y = startY + (endY - startY) * 0.7 + Math.random() * 200 - 100;
      rotation = 90;
      break;
    case 3: // Dari kanan ke kiri
      startX = containerWidth + 50;
      startY = Math.random() * containerHeight;
      endX = -50;
      endY = Math.random() * containerHeight;
      cp1X = startX - (startX - endX) * 0.3;
      cp1Y = startY + (endY - startY) * 0.3 + Math.random() * 200 - 100;
      cp2X = startX - (startX - endX) * 0.7;
      cp2Y = startY + (endY - startY) * 0.7 + Math.random() * 200 - 100;
      rotation = -90;
      break;
  }

  rocket.style.left = `${startX}px`;
  rocket.style.top = `${startY}px`;
  rocket.style.transform = `rotate(${rotation - 15}deg)`;

  // Append ke container div, bukan body
  containerDiv.appendChild(rocket);

  let startTime = performance.now();
  let duration = 5;

  function animateRocket(time) {
    let elapsedTime = (time - startTime) / 1000;
    let progress = elapsedTime / duration;

    if (progress < 1) {
      let t = progress;
      let x =
        Math.pow(1 - t, 3) * startX +
        3 * Math.pow(1 - t, 2) * t * cp1X +
        3 * (1 - t) * Math.pow(t, 2) * cp2X +
        Math.pow(t, 3) * endX;
      let y =
        Math.pow(1 - t, 3) * startY +
        3 * Math.pow(1 - t, 2) * t * cp1Y +
        3 * (1 - t) * Math.pow(t, 2) * cp2Y +
        Math.pow(t, 3) * endY;
      let angle =
        Math.atan2(
          y - parseFloat(rocket.style.top),
          x - parseFloat(rocket.style.left),
        ) *
        (180 / Math.PI);

      rocket.style.left = `${x}px`;
      rocket.style.top = `${y}px`;
      rocket.style.transform = `rotate(${angle + 90}deg)`;
      requestAnimationFrame(animateRocket);
    } else {
      rocket.remove();
    }
  }

  requestAnimationFrame(animateRocket);
}

// Cara penggunaan:
let rocketContainer = document.getElementById("hero"); // Ganti dengan ID div Anda
setInterval(() => createRocket(rocketContainer), 5000);

//animasi stacking card pada hero section
const sections = document.querySelectorAll(".hero");

function handleScroll() {
  const scrollY = window.scrollY;
  const windowHeight = window.innerHeight;

  sections.forEach((section, index) => {
    const sectionStart = index * windowHeight;
    const sectionProgress = Math.max(
      0,
      Math.min(1, (scrollY - sectionStart) / windowHeight),
    );

    const scale = 1 - sectionProgress * 0.1;
    const opacity = 1 - sectionProgress * 1;

    section.style.transform = `scale(${scale})`;
    section.style.opacity = opacity;
  });
}

window.addEventListener("scroll", handleScroll);
handleScroll(); // Initial call
