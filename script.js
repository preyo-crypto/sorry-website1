const pages = document.querySelectorAll(".page");
const nextButtons = document.querySelectorAll(".next-btn[data-next]");
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");
const floatingRoses = document.getElementById("floatingRoses");

function showPage(pageId) {
  pages.forEach((page) => {
    page.classList.remove("active");
  });

  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

nextButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const nextPage = this.getAttribute("data-next");
    showPage(nextPage);
  });
});

musicBtn.addEventListener("click", async function () {
  try {
    if (bgMusic.paused) {
      await bgMusic.play();
      musicBtn.textContent = "Pause Music";
    } else {
      bgMusic.pause();
      musicBtn.textContent = "Play Music";
    }
  } catch (error) {
    alert("Music file not found. Please keep romantic-song.mp3 in the main folder.");
  }
});

function createRose() {
  const rose = document.createElement("div");
  rose.classList.add("rose");
  rose.innerHTML = "🌹";
  rose.style.left = Math.random() * 100 + "vw";
  rose.style.fontSize = Math.random() * 12 + 16 + "px";
  rose.style.animationDuration = Math.random() * 4 + 6 + "s";
  floatingRoses.appendChild(rose);

  setTimeout(() => {
    rose.remove();
  }, 10000);
}

setInterval(createRose, 700);