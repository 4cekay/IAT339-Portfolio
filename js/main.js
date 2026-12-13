// LANDING PAGE BIO TOGGLE

const toggleIntro = document.getElementById("toggle-intro");

toggleIntro.addEventListener("click", () => {
  toggleIntro.classList.toggle("show-text");
});

// PROJECT CARD DETAILS

const projects = document.getElementsByClassName("project-link");

// CONTACT FORM
// Credits to: https://www.geeksforgeeks.org/javascript/create-a-contact-form-using-html-css-javascript/

document
  .getElementById("contactForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    // Clear previous errors
    const errorElements = document.querySelectorAll(".error-message");
    errorElements.forEach((el) => (el.style.display = "none"));

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validation flags
    let isValid = true;

    // Name validation
    if (name === "") {
      document.getElementById("nameError").textContent = "Name is required";
      document.getElementById("nameError").style.display = "block";
      isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "" || !emailPattern.test(email)) {
      document.getElementById("emailError").textContent =
        "Valid email is required";
      document.getElementById("emailError").style.display = "block";
      isValid = false;
    }

    // Message validation
    if (message === "") {
      document.getElementById("messageError").textContent =
        "Message is required";
      document.getElementById("messageError").style.display = "block";
      isValid = false;
    }

    // If form is valid, you can submit it or perform any other action
    if (isValid) {
      alert("Form submitted successfully!");
      // You can also submit the form here using AJAX or similar methods
    }
  });
