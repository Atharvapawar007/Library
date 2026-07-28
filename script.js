// DOM references
const newBookButton = document.querySelector("#newBook");
const dialog = document.querySelector("dialog");
const closeButton = document.querySelector("#close");
const addBookButton = document.querySelector("#addBook")

const bookNameInput = document.querySelector("#bookName");
const authorNameInput = document.querySelector("#authorName");

const tableBody = document.querySelector("tbody");

// Event listeners
newBookButton.addEventListener("click", () => {
  dialog.showModal();
})

closeButton.addEventListener("click", () => {
  bookNameInput.value = "";
  authorNameInput.value = "";
  dialog.close();
})

addBookButton.addEventListener("click", (event) => {
  event.preventDefault();

  const bookName = bookNameInput.value;
  const authorName = authorNameInput.value;

  addBookToLibrary(bookName, authorName);

  bookNameInput.value = "";
  authorNameInput.value = "";
})

// Library array
const myLibrary = [];

// Book constructor
function Book(bookName, author) {
  // the constructor...
  this.bookID = crypto.randomUUID();
  this.bookName = bookName;
  this.author = author;
}

// addBookToLibrary()
function addBookToLibrary(bookName, authorName) {
  // take params, create a book then store it in the array
  const book = new Book(bookName, authorName);
  myLibrary.push(book);
  displayLibrary();
  dialog.close();
}

// displayLibrary()
function displayLibrary(){
  tableBody.innerHTML = "";
  for(let i = 0; i < myLibrary.length; i++){
    const book = myLibrary[i];
    appendBookRow(book);
  }
}


//appendBookRow()
function appendBookRow(book){
  const tableRow = document.createElement("tr");
  tableRow.innerHTML = `
    <td>${book.bookID}</td>
    <td>${book.bookName}</td>
    <td>${book.author}</td>
    <td>
        <label class="switch">
            <input type="checkbox">
            <span class="slider"></span>
        </label>
    </td>
    <td>
        <button class="remove-btn" data-id="${book.bookID}">Remove</button>
    </td>
  `;
  tableBody.appendChild(tableRow);

  // removeBook();
  const removeButton = tableRow.querySelector(".remove-btn");
  removeButton.addEventListener("click", (event) => {
    const id = event.target.dataset.id;
    for(let i = 0; i < myLibrary.length; i++){
      if(myLibrary[i].bookID === id){
        myLibrary.splice(i, 1);
        break;
      }
    }
    displayLibrary();
  });
}

displayLibrary();