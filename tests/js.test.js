/**
 * @jest-environment jsdom
 */

document.body.innerHTML = `
  <button id="cta-btn"></button>
  <form id="contact-form">
    <input id="name" />
    <input id="email" />
  </form>
`;

const { validateForm } = require("../script.js");
const { fail } = require("./_helpers");

describe("JavaScript Learning Checks", () => {
  test("validateForm returns true for valid input", () => {
    const result = validateForm("John", "john@email.com");

    if (result !== true) {
      fail("validateForm must return TRUE for valid name and email.");
    }
  });

  test("validateForm rejects empty fields", () => {
    const result = validateForm("", "");

    if (result !== false) {
      fail("validateForm must return FALSE when fields are empty.");
    }
  });

  test("validateForm rejects invalid email", () => {
    const result = validateForm("John", "invalid");

    if (result !== false) {
      fail("validateForm must reject invalid email formats.");
    }
  });

  test("CTA button exists", () => {
    const button = document.getElementById("cta-btn");

    if (!button) {
      fail("CTA button (#cta-btn) must exist in HTML.");
    }
  });
});
