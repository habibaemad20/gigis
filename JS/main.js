// ================= MENU TOGGLE  =================
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".navbar");

menu.addEventListener("click", () => {
  nav.classList.toggle("active");
});


// ================= CLOSE MENU =================
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
    nav.classList.remove("active");
  });
});


// ================= SCROLL ANIMATION (Intersection Observer) =================
const elements = document.querySelectorAll(".ddd, .service, .about-box");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2
  }
);

elements.forEach(el => observer.observe(el));


// ================= CONTACT FORM VALIDATION =================
const form = document.querySelector(".contact-form");
const msg = document.getElementById("form-message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const firstName = document.getElementById("fname").value.trim();
  const lastName = document.getElementById("lname").value.trim();
  const email = document.getElementById("e").value.trim();
  const subject = document.getElementById("sub").value.trim();
  const message = document.getElementById("m").value.trim();

  if (!firstName || !lastName || !email || !message) {
    msg.textContent = "⚠ Please fill all required fields!";
    msg.style.color = "red";
    return;
  }
  msg.textContent = "✅ Message sent successfully!";
  msg.style.color = "green";

  console.log({
    firstName,
    lastName,
    email,
    subject,
    message
  });

  // Reset form
  form.reset();
});