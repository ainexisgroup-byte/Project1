// ===============================
// DOM INTERACTIVITY (INCOMPLETE)
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("cta-btn");
  const form = document.getElementById("contact-form");

  // TODO: Implement button click behavior
  function handleClick() {
    // Example:
    // - Show alert
    // - Scroll to form
    // - Change button text
  }

  // ❌ Intentionally NOT attached (students must fix)
  // button.addEventListener("click", handleClick);

  // TODO: Handle form submission
  // Requirements:
  // - prevent default
  // - get input values
  // - call validateForm()
  // - show feedback

  // ❌ Intentionally NOT implemented
  // form.addEventListener("submit", (e) => {
  //   e.preventDefault();
  // });
});

// ===============================
// VALIDATION (INTENTIONALLY WRONG)
// ===============================

function validateForm(name, email) {
  // TODO:
  // - Check empty fields
  // - Validate email format
  // - Return true if valid

  return false; // ❌ Always wrong → tests fail
}

// ⚠️ Do NOT remove this (used by tests)
module.exports = { validateForm };
