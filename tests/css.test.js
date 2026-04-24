const fs = require("fs");
const path = require("path");
const { fail } = require("./_helpers");

const css = fs.readFileSync(path.resolve(__dirname, "../style.css"), "utf8");

describe("CSS Learning Checks", () => {
  test("Navbar uses flexbox", () => {
    if (!/\.navbar\s*{[^}]*display\s*:\s*flex/.test(css)) {
      fail("Add display: flex inside .navbar for proper layout alignment.");
    }
  });

  test("Features section uses grid or flex", () => {
    if (!/\.features\s*{[^}]*display\s*:\s*(grid|flex)/.test(css)) {
      fail("Use CSS Grid or Flexbox inside .features for layout structure.");
    }
  });

  test("Buttons have hover effect", () => {
    if (!/button:hover/.test(css)) {
      fail("Add :hover styling to buttons for better interactivity.");
    }
  });

  test("Cards include shadow styling", () => {
    if (!/\.card\s*{[^}]*box-shadow/.test(css)) {
      fail("Add box-shadow to .card for visual depth.");
    }
  });

  test("Responsive design exists", () => {
    if (!/@media\s*\(.*\)/.test(css)) {
      fail("Add at least one @media query for responsive design.");
    }
  });
});
