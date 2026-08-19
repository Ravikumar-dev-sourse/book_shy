
const openPopupBtn = document.getElementById("openPopupBtn");
const cancelPopupBtn = document.getElementById("cancelPopupBtn");
const overlay = document.getElementById("overlay");
const popupModal = document.getElementById("popupModal");
const bookForm = document.getElementById("bookForm");
const bookContainer = document.getElementById("bookContainer");

const bookTitleInput = document.getElementById("bookTitle");
const bookAuthorInput = document.getElementById("bookAuthor");
const bookDescriptionInput = document.getElementById("bookDescription");

let books = JSON.parse(localStorage.getItem("books")) || [];


openPopupBtn.addEventListener("click", () => {
    overlay.style.display = "block";
    popupModal.style.display = "block";
    bookTitleInput.focus();
});


function closeModal() {
    overlay.style.display = "none";
    popupModal.style.display = "none";
    bookForm.reset();
}

cancelPopupBtn.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);


document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popupModal.style.display === "block") {
        closeModal();
    }
});


function displayBooks() {
    bookContainer.innerHTML = "";

    if (books.length === 0) {
        bookContainer.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-folder-open"></i>
                <h3>No books added yet</h3>
                <p>Click the + button at the bottom right to add your first book!</p>
            </div>
        `;
        return;
    }

    books.forEach((book, index) => {
        const card = document.createElement("div");
        card.className = "box-container";

        card.innerHTML = `
            <div class="card-content">
                <h2>${escapeHtml(book.title)}</h2>
                <h5>By ${escapeHtml(book.author)}</h5>
                <p>${escapeHtml(book.description)}</p>
            </div>
            <button class="delete-btn" onclick="deleteBook(${index})">
                <i class="fa-regular fa-trash-can"></i> Delete
            </button>
        `;
        bookContainer.appendChild(card);
    });
}


bookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = bookTitleInput.value.trim();
    const author = bookAuthorInput.value.trim();
    const description = bookDescriptionInput.value.trim();

    if (!title || !author || !description) return;

    books.push({ title, author, description });
    localStorage.setItem("books", JSON.stringify(books));

    displayBooks();
    closeModal();
});


function deleteBook(index) {
    books.splice(index, 1);
    localStorage.setItem("books", JSON.stringify(books));
    displayBooks();
}


function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}


displayBooks();