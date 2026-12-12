(function () {
  "use strict";

  var WHATSAPP_NUMBER = "923429486918";
  var EMAIL_ADDRESS = "ahmaddigitalmarketingpro@gmail.com";

  /* 1. Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  var menuToggle = document.querySelector("[data-menu-toggle]");
  var mobileMenu = document.querySelector("[data-mobile-menu]");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      var isOpen = mobileMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        mobileMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.focus();
      }
    });
  }

  /* 2. Resilient Optional Image Handling (hide space neatly if image missing)
     ------------------------------------------------------------------------ */
  var hideMissingImage = function (img) {
    var wrapper = img.closest("[data-image-wrapper]");
    if (wrapper) {
      wrapper.classList.add("is-hidden");
    } else {
      img.classList.add("is-hidden");
    }

    var heroGrid = img.closest("[data-hero-grid]");
    if (heroGrid) {
      heroGrid.classList.add("hero-grid--single");
    }
  };

  var managedImages = document.querySelectorAll("img[data-hide-on-error]");
  managedImages.forEach(function (img) {
    img.addEventListener("error", function () {
      hideMissingImage(img);
    });

    if (img.complete && img.naturalWidth === 0) {
      hideMissingImage(img);
    }
  });

  /* 3. Contact Form Validation & Direct WhatsApp / Email Launch
     ------------------------------------------------------------------------ */
  var contactForm = document.querySelector("[data-contact-form]");

  if (contactForm) {
    var nameInput = contactForm.querySelector("#contact-name");
    var serviceInput = contactForm.querySelector("#contact-service");
    var messageInput = contactForm.querySelector("#contact-message");
    var formAlert = contactForm.querySelector("[data-form-alert]");
    var formAlertText = contactForm.querySelector("[data-form-alert-text]");
    var sendButtons = contactForm.querySelectorAll("[data-send-channel]");

    var clearFieldError = function (input) {
      if (!input) return;
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      var errorEl = contactForm.querySelector('[data-error-for="' + input.id + '"]');
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.classList.add("is-hidden");
      }
    };

    var setFieldError = function (input, message) {
      if (!input) return;
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      var errorEl = contactForm.querySelector('[data-error-for="' + input.id + '"]');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.remove("is-hidden");
      }
    };

    var validateForm = function () {
      var firstInvalid = null;

      clearFieldError(nameInput);
      clearFieldError(serviceInput);
      clearFieldError(messageInput);

      if (formAlert) {
        formAlert.classList.add("is-hidden");
      }

      if (!nameInput || nameInput.value.trim() === "") {
        setFieldError(nameInput, "Please enter your name.");
        firstInvalid = firstInvalid || nameInput;
      }

      if (!serviceInput || serviceInput.value.trim() === "") {
        setFieldError(serviceInput, "Please select a service.");
        firstInvalid = firstInvalid || serviceInput;
      }

      if (!messageInput || messageInput.value.trim() === "") {
        setFieldError(messageInput, "Please enter your message.");
        firstInvalid = firstInvalid || messageInput;
      }

      if (firstInvalid) {
        if (formAlert && formAlertText) {
          formAlertText.textContent = "Please fill in all required fields before sending.";
          formAlert.classList.remove("is-hidden");
        }
        firstInvalid.focus();
        return null;
      }

      return {
        name: nameInput.value.trim(),
        service: serviceInput.value.trim(),
        message: messageInput.value.trim()
      };
    };

    [nameInput, serviceInput, messageInput].forEach(function (field) {
      if (!field) return;
      field.addEventListener("input", function () {
        clearFieldError(field);
        if (formAlert) {
          formAlert.classList.add("is-hidden");
        }
      });
      field.addEventListener("change", function () {
        clearFieldError(field);
        if (formAlert) {
          formAlert.classList.add("is-hidden");
        }
      });
    });

    sendButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var values = validateForm();
        if (!values) return;

        var channel = button.getAttribute("data-send-channel");

        if (channel === "whatsapp") {
          var waText =
            "Hello Ahmad,\n" +
            "Name: " + values.name + "\n" +
            "Service: " + values.service + "\n" +
            "Message: " + values.message;
          var waUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(waText);

          var link = document.createElement("a");
          link.href = waUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } else if (channel === "email") {
          var subject = values.service + " Inquiry from " + values.name;
          var body =
            "Hello Ahmad,\n\n" +
            "Name: " + values.name + "\n" +
            "Service: " + values.service + "\n\n" +
            "Message:\n" + values.message;
          var mailtoUrl =
            "mailto:" +
            EMAIL_ADDRESS +
            "?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(body);

          window.location.href = mailtoUrl;
        }
      });
    });

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  }
})();
