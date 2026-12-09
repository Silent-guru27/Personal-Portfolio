document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contact-form");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const messageInput = document.querySelector("#message");

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    // Basic email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      alert("Please enter your name.");
      nameInput?.focus();
      event.preventDefault();
      return;
    }

    if (!email || !emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      emailInput?.focus();
      event.preventDefault();
      return;
    }

    if (!message) {
      alert("Please enter your message.");
      messageInput?.focus();
      event.preventDefault();
      return;
    }

    // Remove this alert if you are sending the form to an external service
    alert("Thank you! Your message is ready to send.");
  });
});