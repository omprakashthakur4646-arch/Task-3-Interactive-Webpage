// Dropdown menu toggle
const dropbtn = document.querySelector(".dropbtn");
const dropdown = document.getElementById("dropdownMenu");

dropbtn.addEventListener("click", () => {
  dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
});

// Close dropdown if clicked outside
window.addEventListener("click", (event) => {
  if (!event.target.matches(".dropbtn")) {
    if (dropdown.style.display === "block") {
      dropdown.style.display = "none";
    }
  }
});

// Modal open and close
const modal = document.getElementById("myModal");
const openModalBtn = document.getElementById("openModalBtn");
const closeModal = document.getElementById("closeModal");

openModalBtn.addEventListener("click", () => {
  modal.style.display = "block";
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

// Close modal when clicking outside of modal content
window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});

// Form validation
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameValue = form.name.value.trim();
  const emailValue = form.email.value.trim();
  const messageValue = form.message.value.trim();

  if (nameValue === "" || emailValue === "" || messageValue === "") {
    formMessage.style.color = "red";
    formMessage.textContent = "Please fill all fields.";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,6}$/;
  if (!emailPattern.test(emailValue)) {
    formMessage.style.color = "red";
    formMessage.textContent = "Please enter a valid email.";
    return;
  }

  // If valid
  formMessage.style.color = "green";
  formMessage.textContent = "Thank you for your message! We will get back to you soon.";

  // Clear form
  form.reset();
});
