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

// Smooth scroll untuk tulisan scroll indicator
// document.querySelector(".scroll-indicator").addEventListener("click", () => {
//   const nextSection = document.querySelector(".bg-section");
//   nextSection.scrollIntoView({ behavior: "smooth" });
// });

// Set initial state untuk cards (hidden)
const cards = document.querySelectorAll(".tujuan-card, .target-item");

cards.forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(50px) scale(0.9)";
  card.style.transition = "all 0.6s ease";
});

// Animasi card beruntun saat scroll
function revealCards() {
  // Tujuan Cards
  const tujuanCards = document.querySelectorAll(".tujuan-card");
  revealCardSection(tujuanCards);

  // Lomba Cards
  // const lombaCards = document.querySelectorAll(".lomba-card");
  // revealCardSection(lombaCards);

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
