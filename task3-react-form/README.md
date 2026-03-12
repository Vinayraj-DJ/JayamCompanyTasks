# Frontend Coding Round - All Tasks

This folder contains solutions for all three frontend coding tasks.

## Task 1: Reverse String (JavaScript)
**Location:** `task1-reverse-string/reverseString.js`

A JavaScript function that reverses a string without using built-in reverse methods.

### Features:
- ✅ No use of split(), reverse(), or join()
- ✅ Handles empty strings
- ✅ Works with any string input

### Run the code:
```bash
cd task1-reverse-string
node reverseString.js
```

---

## Task 2: Counter App (HTML, CSS, JS)
**Location:** `task2-counter-app/`

A simple counter application with increment, decrement, and reset functionality.

### Features:
- ✅ Increment button (+)
- ✅ Decrement button (−)
- ✅ Reset button
- ✅ Counter value cannot go below 0
- ✅ Visual feedback with disabled state
- ✅ Modern, responsive UI

### Open the app:
Simply open `task2-counter-app/index.html` in your browser.

---

## Task 3: React Controlled Form with Ref
**Location:** `task3-react-form/`

A User Registration System demonstrating controlled components, lifted state, and ref-based parent control.

### Features:
- ✅ **Parent Component** (App.jsx) stores all form data
- ✅ **Child Component** (UserForm.jsx) with controlled inputs
- ✅ Uses **useRef** for input references
- ✅ Uses **forwardRef** to forward ref to child component
- ✅ Uses **useImperativeHandle** to expose methods to parent:
  - Focus first input
  - Reset form
  - Trigger validation
- ✅ **Validation Rules:**
  - Name: Required (cannot be empty)
  - Email: Must contain '@'
  - Age: Must be greater than 0
- ✅ No uncontrolled inputs
- ✅ Real-time validation feedback
- ✅ Beautiful, modern UI

### Setup and Run:
```bash
cd task3-react-form
npm install
npm run dev
```

Then open the URL shown in your browser (usually http://localhost:5173).

---

## File Structure
```
jayam/
├── task1-reverse-string/
│   └── reverseString.js
├── task2-counter-app/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── task3-react-form/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        └── components/
            └── UserForm.jsx
```
