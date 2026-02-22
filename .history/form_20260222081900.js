(function () {
  "use strict";

  const form = document.querySelector("form");

  function validateField(field) {
    let errorEl;

    // Handle radio group
    if (field.type === "radio") {
      const fieldset = field.closest("fieldset");
      errorEl = fieldset.querySelector(".error-message");

      const checked = fieldset.querySelector("input[type='radio']:checked");

      if (!checked) {
        errorEl.textContent = "Please select a project type";
        return false;
      }

      errorEl.textContent = "";
      return true;
    }

    errorEl = field.parentElement.querySelector(".error-message");

    // Optional phone validation
    if (field.type === "tel") {
      const value = field.value.trim();

      // If empty, it's valid because it's optional
      if (value === "") {
        errorEl.textContent = "";
        return true;
      }

      const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;

      if (!phoneRegex.test(value)) {
        errorEl.textContent =
          field.dataset.error || "Please enter a valid phone number";
        return false;
      }

      errorEl.textContent = "";
      return true;
    }

    // Default HTML validation
    if (!field.validity.valid) {
      errorEl.textContent = field.dataset.error || "This field is required";
      return false;
    }

    errorEl.textContent = "";
    return true;
  }

  // Validate on blur
  form.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("blur", () => {
      validateField(input);
    });
  });

  // Submit handler
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    const fields = form.querySelectorAll("input, textarea");

    fields.forEach((field) => {
      const fieldValid = validateField(field);
      if (!fieldValid) {
        isValid = false;
      }
    });

    if (isValid) {
      form.submit();
      form.reset();
    } else {
      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) firstInvalid.focus();
    }
  });
})();
