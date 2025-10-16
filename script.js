document.addEventListener("DOMContentLoaded", () => {
  const title = document.getElementById("title");
  const subtitle = document.getElementById("subtitle");
  const english = "Born from silence, rebuilt by code.";
  const japanese = "沈黙から生まれ、コードによって再構築された。";

  setBackground();
  typewriter(title, english, () => {
    subtitle.style.opacity = 1;
    typewriter(subtitle, japanese);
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
