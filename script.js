document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault(); // stop form submission

  // Get form values
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const successMessage = document.getElementById("successMessage");

  let isValid = true;

  // Clear previous messages
  document.querySelectorAll(".error").forEach(e => e.textContent = "");
  successMessage.textContent = "";

  // Validate Name
  if (name.value.trim() === "") {
      name.nextElementSibling.textContent = "Name is required.";
      isValid = false;
  }

  // Validate Email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email.value.trim() === "") {
      email.nextElementSibling.textContent = "Email is required.";
      isValid = false;
  } else if (!emailPattern.test(email.value.trim())) {
      email.nextElementSibling.textContent = "Please enter a valid email.";
      isValid = false;
  }

  // Validate Message
  if (message.value.trim() === "") {
      message.nextElementSibling.textContent = "Message cannot be empty.";
      isValid = false;
  }

  // Show success message if all fields valid
  if (isValid) {
      successMessage.textContent = "Form submitted successfully!";
      // Optional: clear inputs
      name.value = "";
      email.value = "";
      message.value = "";
  }
});
