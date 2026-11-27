// Get the current hour and display a greeting based on the user's local time
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
  greeting.textContent = "Good morning!";
} else if (hour < 18) {
  greeting.textContent = "Good afternoon!";
} else {
  greeting.textContent = "Good evening!";
}

// Type the detailed About Me text while preserving its inline formatting
const aboutText = document.getElementById("about-text");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (aboutText && !reduceMotion) {
  const textNodes = [];
  const walker = document.createTreeWalker(aboutText, NodeFilter.SHOW_TEXT);

  while (walker.nextNode()) {
    const node = walker.currentNode;
    textNodes.push({ node, text: node.textContent });
  }

  const fullText = textNodes.map(({ text }) => text).join("");
  const cursor = document.createElement("span");
  cursor.className = "typewriter-cursor";
  cursor.setAttribute("aria-hidden", "true");
  aboutText.setAttribute("aria-label", fullText);
  aboutText.setAttribute("aria-busy", "true");

  textNodes.forEach(({ node }) => {
    node.textContent = "";
  });

  const lastTextNode = textNodes[textNodes.length - 1].node;
  lastTextNode.parentNode.insertBefore(cursor, lastTextNode.nextSibling);

  let nodeIndex = 0;
  let characterIndex = 0;

  function typeNextCharacter() {
    while (
      nodeIndex < textNodes.length &&
      characterIndex >= textNodes[nodeIndex].text.length
    ) {
      nodeIndex++;
      characterIndex = 0;
    }

    if (nodeIndex >= textNodes.length) {
      cursor.remove();
      aboutText.setAttribute("aria-busy", "false");
      return;
    }

    const { node, text } = textNodes[nodeIndex];
    node.textContent += text[characterIndex];
    characterIndex++;
    window.setTimeout(typeNextCharacter, 27);
  }

  window.setTimeout(typeNextCharacter, 27);
}

// Show or hide each project description when the button is clicked
const detailsButtons = document.querySelectorAll(".details-button");

detailsButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    const description = button.previousElementSibling;

    if (description.style.display === "block") {
      description.style.display = "none";
      button.textContent = "Show Description";
    } else {
      description.style.display = "block";
      button.textContent = "Hide Description";
    }
  });
});

// Validate the contact form and show feedback to the user
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (name === "" || email === "" || message === "") {
    formMessage.textContent = "Please fill in all fields.";
  } else if (!email.includes("@")) {
    formMessage.textContent = "Please enter a valid email address.";
  } else {
    formMessage.textContent = "Message submitted successfully.";
  }
});

// Fetch and display the current temperature from the Open-Meteo weather API
async function loadWeather() {
  const weatherInfo = document.getElementById("weather-info");
  const latitude = 26.3927;
  const longitude = 50.1131;

  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`
    );

    if (!response.ok) {
      throw new Error("Weather request failed");
    }

    const data = await response.json();
    weatherInfo.textContent =
      `Current temperature in Dhahran: ${data.current.temperature_2m}\u00B0C`;
  } catch (error) {
    weatherInfo.textContent = "Unable to load weather.";
  }
}

loadWeather();

// Track how long the visitor has been on the page during this visit
const visitTime = document.getElementById("visit-time");
const startTime = Date.now();

function updateVisitTime() {
  const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;

  visitTime.textContent =
    `Time on site: ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

updateVisitTime();
setInterval(updateVisitTime, 1000);

// Toggle and remember the selected color theme
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

function applyTheme(theme) {
  const isLightMode = theme === "light";

  document.body.classList.toggle("light-mode", isLightMode);
  themeToggle.setAttribute(
    "aria-label",
    isLightMode ? "Switch to dark mode" : "Switch to light mode"
  );
  themeToggle.setAttribute("aria-pressed", isLightMode);
}

applyTheme(savedTheme);

themeToggle.addEventListener("click", function() {
  const isLightMode = document.body.classList.contains("light-mode");
  const newTheme = isLightMode ? "dark" : "light";

  applyTheme(newTheme);
  localStorage.setItem("theme", newTheme);
});