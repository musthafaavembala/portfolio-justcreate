 // Basic typing effect
const text = "Full Stack Developer";
let index = 0;
const roleElement = document.getElementById("role");

function typeEffect() {
  if (index < text.length) {
    roleElement.textContent += text[index];
    index++;
    setTimeout(typeEffect, 100);
  }
}
typeEffect();

// Dynamic year
document.getElementById("year").textContent = new Date().getFullYear();
