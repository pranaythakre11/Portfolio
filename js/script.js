// Typing Effect
const roles = ["Full Stack Developer", "Data Analyst"];
let roleIndex = 0, charIndex = 0, deleting = false;

function typingEffect() {
  const text = roles[roleIndex];
  document.getElementById("typing-text").textContent =
    deleting ? text.substring(0, charIndex--) : text.substring(0, charIndex++);

  if (!deleting && charIndex === text.length) {
    deleting = true;
    setTimeout(() => {}, 1200);
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }
  setTimeout(typingEffect, deleting ? 60 : 120);
}
typingEffect();

// Scroll Reveal
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});

// Mobile Navbar Toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
const navItems = navLinks.querySelectorAll("a");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  document.body.classList.toggle("no-scroll");
});

navItems.forEach(item => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("active");
    document.body.classList.remove("no-scroll");
  });
});

/* =========================
   EmailJS Contact Form
========================= */


(function () {
  emailjs.init("hSauj-TVX1fN83tBN"); // replace with your key
})();

document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  // Combine first + last name
  const firstName = document.querySelector('input[name="first_name"]').value;
  const lastName = document.querySelector('input[name="last_name"]').value;
  document.getElementById("from_name").value = firstName + " " + lastName;

  emailjs.sendForm(
    "service_irbj18p",
    "template_rmep7ag",
    this
  )
  .then(() => {
    alert("Message sent successfully 🚀");
    this.reset();
  })
  .catch((error) => {
    alert("Failed to send message ❌");
    console.error(error);
  });
});
