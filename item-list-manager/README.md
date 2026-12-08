# React Dynamic Item List Manager

This project is a lightweight React application that demonstrates how to manage dynamic array states and controlled form inputs using React's `useState` hook. It serves as a practical exercise in handling user input, validating entries, and rendering dynamic lists cleanly in React.

You can test adding various items through the input field in `App.jsx` to observe real-time state updates and list rendering!

Please note: I have not enhanced the UI with CSS, as my main goal is mastering React core concepts, not CSS. You can add custom CSS styling as per your choice!

## 🚀 Features

- **Controlled Input Field:** Synchronizes the `<input>` element's value directly with React state (`input`) for predictable data flow.
- **Empty Input Validation:** Prevents blank or whitespace-only entries from being added to the list using `.trim()`.
- **Immutable State Updates:** Safely appends new entries to the existing `items` array using functional state updates and the spread operator (`[...prev, input]`).
- **Automatic Input Reset:** Clears the text field immediately after a valid item is successfully added.

## 🛠️ How it Works

1. **State Management (`items` and `input`):**
   The `App` component tracks two independent pieces of state:
   - `items` (initialized to `[]`): Stores the collection of added strings.
   - `input` (initialized to `""`): Tracks the current value typed into the text box.

2. **Adding & Validating Items (`handleAddItem`):**
   When the **Add Item** button is clicked:
   - `input.trim().length === 0` checks whether the input is empty or contains only spaces, returning early if invalid.
   - If valid, `setItems((prev) => [...prev, input])` creates a new array containing all previous items plus the new entry.
   - `setInput("")` resets the controlled input field back to an empty string.

3. **Rendering the List:**
   - The `items` array is mapped over using `.map((item, index) => ...)` to dynamically generate `<li>` elements inside an unordered list (`<ul>`).

## 🚀 How to Run

1. Navigate to the folder:
```bash
cd item-list-manager
Install all packages:

Bash
npm install
Start the development server:

Bash
npm run dev