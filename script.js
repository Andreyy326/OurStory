
// CONTORUL RELATIEI

const startDate = new Date("2025-06-15T00:00:00");

function updateCounter() {
  const now = new Date();
  const difference = now - startDate;

  const counter = document.getElementById("counter");

  if (difference < 0) {
    counter.textContent = "Povestea voastră abia începe! ❤️";
    return;
  }

  const seconds = Math.floor(difference / 1000);
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  counter.textContent =
    `${days} zile, ${hours} ore, ${minutes} minute și ${remainingSeconds} secunde`;
}

updateCounter();
setInterval(updateCounter, 1000);


// DESCHIDEREA SCRISORII

const envelope = document.getElementById("envelope");
const letterButton = document.getElementById("letterButton");

letterButton.addEventListener("click", () => {
  envelope.classList.toggle("open");

  letterButton.textContent = envelope.classList.contains("open")
    ? "Închide scrisoarea 💌"
    : "Deschide scrisoarea 💌";
});


// INIMI PLUTITOARE

const heartsContainer = document.querySelector(".hearts-container");

function createHeart() {
  const heart = document.createElement("span");

  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 12 + Math.random() * 20 + "px";
  heart.style.animationDuration = 5 + Math.random() * 5 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createHeart, 700);


// ANIMATII LA DERULARE

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

document.querySelectorAll(".section").forEach(section => {
  section.classList.add("reveal");
  observer.observe(section);
});


// MARIREA FOTOGRAFIILOR

const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(img => {
  img.addEventListener("click", () => {
    lightboxImage.src = img.src;
    lightbox.style.display = "flex";
  });
});

closeLightbox.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    lightbox.style.display = "none";
  }
});


// SURPRIZA FINALA

const surpriseButton = document.getElementById("surpriseButton");

surpriseButton.addEventListener("click", () => {
  const surprise = document.getElementById("finalSurprise");

  surprise.innerHTML = `
    <div class="final-message">
      <h2>Pentru Alexandra & Mihai ❤️</h2>

      <p>
        Unele povești sunt atât de frumoase încât merită
        păstrate pentru totdeauna.
      </p>

      <p>
        Să aveți parte de cât mai multe zâmbete, aventuri,
        momente speciale și amintiri de neuitat!
      </p>

      <p>
        Fiecare zi să vă aducă un motiv nou să zâmbiți
        unul lângă celălalt.
      </p>

      <div class="surprise-hearts">♡ ♥ ♡</div>
    </div>
  `;

  surpriseButton.style.display = "none";

  surprise.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});
