/**
 * @jest-environment jsdom
 */

const fs = require("fs");
const path = require("path");
const { fail } = require("./_helpers");

const html = fs.readFileSync(path.resolve(__dirname, "../index.html"), "utf8");

describe("HTML / DOM Learning Checks", () => {
  let document;

  beforeEach(() => {
    document = new DOMParser().parseFromString(html, "text/html");
  });

  test("Semantic nav is used", () => {
    if (!document.querySelector("nav")) {
      fail("Replace navbar div with a semantic <nav> element.");
    }
  });

  test("Main section exists", () => {
    if (!document.querySelector("main")) {
      fail("Wrap page content inside a <main> tag.");
    }
  });

  test("About section exists", () => {
    if (!document.querySelector(".about")) {
      fail("Create an About section with class='about'.");
    }
  });

  test("Form inputs have labels", () => {
    const labels = document.querySelectorAll("label");

    if (labels.length === 0) {
      fail("Add <label> elements for all form inputs for accessibility.");
    }
  });

  test("Navbar contains links", () => {
    const links = document.querySelectorAll(".navbar a");

    if (links.length === 0) {
      fail("Add navigation links (<a>) inside the navbar.");
    }
  });
});
