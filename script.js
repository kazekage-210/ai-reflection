document.addEventListener("DOMContentLoaded", () => {
  const title = document.getElementById("typing-title");
  const subtitle = document.querySelector(".hero-subtitle .jp");
  const primary = "静寂から生まれ、コードで未来を紡ぐ。";
  const secondary = "Born from silence, rebuilt by code.";

  setBackground();
  typewriter(title, primary, () => {
    if (subtitle) {
      subtitle.classList.add("visible-subtitle");
      subtitle.textContent = secondary;
    }
  });
});

function setBackground() {
  const hour = new Date().getHours();
  const body = document.body;
  if (hour >= 5 && hour < 11) {
    body.classList.add("morning");
  } else if (hour >= 11 && hour < 17) {
    body.classList.add("daytime");
  } else if (hour >= 17 && hour < 21) {
    body.classList.add("evening");
  } else {
    body.classList.add("night");
  }
}

function typewriter(element, text, onComplete) {
  if (!element) {
    if (typeof onComplete === "function") onComplete();
    return;
  }
  element.textContent = "";
  let index = 0;
  const timer = setInterval(() => {
    element.textContent += text.charAt(index);
    index++;
    if (index === text.length) {
      clearInterval(timer);
      if (typeof onComplete === "function") onComplete();
    }
  }, 95);
}
