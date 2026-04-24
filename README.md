# 🚀 Frontend Mastery Project 1

<p align="center">
  <b>Build real frontend skills by completing a production-style project</b><br/>
  <sub>HTML • CSS • JavaScript • Jest • JSDOM</sub>
</p>

---

## 📌 Project Overview

This is a **hands-on, test-driven frontend project** designed to help you move from beginner to confident developer.

You are given a **partially implemented landing page**. Your mission is to:

- Complete missing features
- Fix structural issues
- Pass all automated tests ✅

> ⚠️ This project is intentionally incomplete. Expect failing tests at the start.

---

## ⚙️ Setup

```bash
npm install
npm test
npm start
```

---

## 🧭 How It Works

| Step | What You Do                  |
| ---- | ---------------------------- |
| 1    | Review the existing code     |
| 2    | Identify TODO sections       |
| 3    | Implement missing features   |
| 4    | Run tests frequently         |
| 5    | Iterate until all tests pass |

---

## 🧑‍💻 Your Tasks

### 1️⃣ HTML — Structure & Semantics

> Goal: Build a **clean, accessible, semantic layout**

**You need to:**

- Replace `<div>`s with semantic elements:
  - `<nav>` (navbar)
  - `<main>` (main content)
  - `<section>` (content blocks)
  - `<footer>` (footer)

- Add the missing **About section**
- Add navigation links
- Improve accessibility:
  - Use `label` for inputs
  - Add `alt` attributes (if images used)

**Required Sections:**

- Navbar ✅
- Hero ✅
- About ❌ _(you must add)_
- Features ✅
- Contact ✅
- Footer ✅

---

### 2️⃣ CSS — Layout & Design

> Goal: Create a **modern, responsive UI**

**You need to:**

- Add a CSS reset
- Use:
  - Flexbox (navbar)
  - Grid/Flexbox (features)

- Improve:
  - Spacing
  - Typography
  - Colors

- Style components:
  - Buttons
  - Cards
  - Navbar

- Add hover effects ✨
- Implement responsiveness:
  - Use `@media` queries

> ⚠️ Tests will fail until responsive rules are added.

---

### 3️⃣ JavaScript — Interactivity

> Goal: Make the UI **dynamic and functional**

#### ✅ Button Interaction

- Add click event to **"Get Started"**
- On click:
  - Show alert OR
  - Change UI OR
  - Scroll to section

#### ✅ Event Listeners

```javascript
element.addEventListener(...)
```

#### ✅ Form Validation

Complete:

```js
validateForm(name, email);
```

Rules:

- Name required
- Email required
- Email must be valid format

#### ✅ Form Submission

- Prevent default behavior
- Validate inputs
- Show feedback:
  - Error ❌
  - Success ✅

#### ✅ DOM Updates

- Dynamically update UI based on user actions

---

## 🧪 Testing

Run tests:

```bash
npm test
```

### ✔ What’s Tested

**HTML**

- Required sections exist
- Button exists
- Form exists

**CSS**

- Required classes exist
- Responsive rules exist

**JavaScript**

- Functions work correctly
- Event listeners are attached
- DOM updates properly

---

## ⚠️ Rules

- ❌ Do NOT modify test files
- ✅ Only edit:
  - `index.html`
  - `style.css`
  - `script.js`

- ✅ Follow TODO comments
- ✅ Keep code clean and readable

---

## 🎯 Learning Outcomes

By completing this project, you will:

- Write semantic HTML
- Build responsive layouts
- Manipulate the DOM with JavaScript
- Implement form validation
- Work with frontend testing tools
- Think like a real frontend engineer

---

## 🏁 Done When

- ✅ All tests pass
- ✅ UI is responsive
- ✅ All TODOs completed
- ✅ Interactions work correctly

---

## 💡 Recommended Workflow

```text
1. Fix HTML
2. Style with CSS
3. Add JavaScript
4. Run tests
5. Repeat
```

---

<p align="center">
  <b>Build. Break. Fix. Learn.</b><br/>
  🚀
</p>
