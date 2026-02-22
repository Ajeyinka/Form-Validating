document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("myform");
  const messageBox = document.getElementById("messagebox");
  const errorList = messageBox.querySelector("ul");
  const successMessage = document.querySelector(".form-success");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Reset UI
    errorList.innerHTML = "";
    messageBox.style.display = "none";
    successMessage.style.display = "none";

    let errors = [];

    const name = form.querySelector("#name").value.trim();
    const email = form.querySelector("#email").value.trim();
    const phone = form.querySelector("#phone").value.trim();
    const textarea = form.querySelector("#textarea").value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9+\-\s()]{7,15}$/;
    const nameRegex = /^[A-Za-z\s'-]{2,}$/;

    // Name
    if (!name) {
      errors.push("Please provide your name.");
    } else if (!nameRegex.test(name)) {
      errors.push("Name cannot contain numbers.");
    }

    // Email
    if (!email) {
      errors.push("You must provide an email.");
    } else if (!emailRegex.test(email)) {
      errors.push("Please enter a valid email address.");
    }

    // Phone
    if (!phone) {
      errors.push("Please provide a phone number.");
    } else if (!phoneRegex.test(phone)) {
      errors.push("Please enter a valid phone number.");
    }

    // Message
    if (!textarea) {
      errors.push("Please tell me about your project.");
    }

    // Show errors
    if (errors.length > 0) {
      messageBox.style.display = "block";

      errors.forEach(function (error) {
        const li = document.createElement("li");
        li.textContent = error;
        errorList.appendChild(li);
      });

      return;
    }

    // If validation passes → submit to Formspree
    form.submit();

    // Optional: show success without redirect (only if you later switch to fetch)
    // successMessage.style.display = "block";
  });
});
