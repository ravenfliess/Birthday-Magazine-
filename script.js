const pageFlip = new St.PageFlip(
  document.getElementById("book"),
  {
    width: 600,
    height: 800,
    size: "stretch",
    maxShadowOpacity: 0.7,
    showCover: true,
    mobileScrollSupport: false,
    usePortrait: true,
    drawShadow: true
  }
);



// List your pages here
const pages = [
  "01.png",
  "02.png",
  "03.png",
  "04.png",
  "05.png",
  "06.png",
  "07.png",
  "08.png",
  "09.png",
  "10.png",
  "11.png",
  "12.png",
  "13.png",
  "14.png",
];

pageFlip.loadFromImages(pages);

function createHeartParticle() {
  const heart = document.createElement("div");

  const size = 6 + Math.random() * 6;

  heart.style.position = "fixed";
  heart.style.width = size + "px";
  heart.style.height = size + "px";
  heart.style.background = "#ff8fb1";
  heart.style.transform = "rotate(45deg)";
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.top = window.innerHeight + "px";
  heart.style.pointerEvents = "none";
  heart.style.opacity = 0.9;

  // Glow
  heart.style.boxShadow = "0 0 10px rgba(255,120,180,0.8)";

  // Create heart bumps
  const before = document.createElement("div");
  const after = document.createElement("div");

  [before, after].forEach(circle => {
    circle.style.position = "absolute";
    circle.style.width = size + "px";
    circle.style.height = size + "px";
    circle.style.background = "#ff8fb1";
    circle.style.borderRadius = "50%";
  });

  before.style.top = -size / 2 + "px";
  before.style.left = "0px";

  after.style.left = -size / 2 + "px";
  after.style.top = "0px";

  heart.appendChild(before);
  heart.appendChild(after);

  document.body.appendChild(heart);

  heart.animate([
    { transform: "translateY(0) rotate(45deg) scale(1)", opacity: 1 },
    { transform: "translateY(-120vh) rotate(45deg) scale(0.5)", opacity: 0 }
  ], {
    duration: 7000 + Math.random() * 3000,
    easing: "ease-out"
  });

  setTimeout(() => heart.remove(), 10000);
}

// Balanced density (not too much)
setInterval(createHeartParticle, 220);

