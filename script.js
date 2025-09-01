(function () {
  "use strict";

  const form = document.getElementById("contactForm");
  const inputs = form.querySelectorAll("input, textarea, select");
  const submitBtn = form.querySelector('button[type="submit"]');

  // 👇 Your deployed Google Apps Script Web App URL
  const scriptURL =
    "https://script.google.com/macros/s/AKfycbxumAbJAw_z5DJUgWGTCelhAJ3BSux41xQ4eciZmJg9cQEYHqIkmbVSj6GTzD9OZMFVOA/exec ";

  // Confirmation alert container
  const alertBox = document.createElement("div");
  form.parentNode.insertBefore(alertBox, form);

  // On submit
  form.addEventListener(
    "submit",
    function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        event.stopPropagation();
        form.classList.add("was-validated");
        return;
      }

      // Disable button for cooldown
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      // Collect form data
      const formData = {};
      new FormData(form).forEach((value, key) => {
        formData[key] = value;
      });

      // Send to Google Sheets
      fetch(scriptURL, {
        method: "POST",
        body: JSON.stringify(formData),
      })
        .then((response) => response.json())
        .then((result) => {
          // ✅ Success alert
          alertBox.innerHTML = `
          <div class="alert alert-success alert-dismissible fade show mt-3" role="alert">
            <strong>Success!</strong> Your message has been sent.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
          </div>`;
          // Reset form
          form.reset();
          form.classList.remove("was-validated");
          inputs.forEach((input) =>
            input.classList.remove("is-valid", "is-invalid")
          );
        })
        .catch((error) => {
          // ❌ Error alert
          alertBox.innerHTML = `
          <div class="alert alert-danger alert-dismissible fade show mt-3" role="alert">
            <strong>Error!</strong> Something went wrong. Please try again.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
          </div>`;
        })
        .finally(() => {
          // Cooldown timer (5 seconds)
          let cooldown = 5;
          submitBtn.textContent = `Wait ${cooldown}s`;
          const interval = setInterval(() => {
            cooldown--;
            if (cooldown > 0) {
              submitBtn.textContent = `Wait ${cooldown}s`;
            } else {
              clearInterval(interval);
              submitBtn.disabled = false;
              submitBtn.textContent = "Send Message";
            }
          }, 1000);
        });
    },
    false
  );

  // Real-time validation
  inputs.forEach((input) => {
    const validate = () => {
      if (input.checkValidity()) {
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
      } else {
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
      }
    };
    input.addEventListener("input", validate);
    input.addEventListener("change", validate);
  });
})();

window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar-pc");
  if (window.scrollY > 50) {
    // adjust scroll distance as needed
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
