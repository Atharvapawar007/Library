# Library

A simple Library Management application built with **HTML**, **CSS**, and **Vanilla JavaScript** as part of **The Odin Project** curriculum.

The application allows users to maintain a small in-memory collection of books by adding and removing them through a clean and minimal user interface.

---

## Features

- Add new books using a modal dialog.
- Generate a unique ID for every book using `crypto.randomUUID()`.
- Display all books in a dynamic table.
- Remove books from the library.
- Automatic table re-rendering after every change.
- Responsive and minimal Material-inspired UI.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)

---

## Project Structure

```
Library/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## How It Works

### 1. Add a Book

Click the **New Book** button.

A dialog box appears where you can enter:

- Book Name
- Author Name

Click **Add Book** to save the book.

---

### 2. Book Creation

Every book is created as a JavaScript object using the `Book` constructor.

Each book contains:

- Unique Book ID
- Book Name
- Author Name

---

### 3. Library Storage

All books are stored inside the `myLibrary` array.

Whenever a new book is added:

1. A new `Book` object is created.
2. It is pushed into `myLibrary`.
3. The table is redrawn.

---

### 4. Displaying Books

The `displayLibrary()` function is responsible for rendering the contents of `myLibrary` onto the webpage.

Before rendering:

- Existing table rows are removed.
- Every book in the array is recreated as a new table row.

This ensures the table always matches the current state of the array.

---

### 5. Removing Books

Each row contains a **Remove** button.

Every Remove button stores its corresponding book's unique ID using a custom `data-id` attribute.

When clicked:

- The matching book is removed from `myLibrary`.
- The table is rendered again.

---

## Current Functionality

- Add books
- Remove books
- Unique ID generation
- Dynamic DOM manipulation
- Modal dialog for user input

---

## Future Improvements

- Toggle book read status.
- Store data using Local Storage.
- Add page count.
- Add form validation.
- Search books.
- Edit existing books.
- Sort books by title or author.

---

## Learning Outcomes

This project helped reinforce concepts such as:

- Constructors
- Objects
- Arrays
- DOM Manipulation
- Event Listeners
- Forms
- Dialog Element
- Template Literals
- Data Attributes
- Dynamic HTML Generation
- JavaScript Functions
- Array Methods

---

## Acknowledgements

This project was built as part of **The Odin Project** JavaScript curriculum.

https://www.theodinproject.com/