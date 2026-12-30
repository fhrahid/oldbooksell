
// Retrieve books from localStorage
function getBooks() {
    return JSON.parse(localStorage.getItem("books")) || [];
}

// Save books and refresh the list
function saveBooks(books) {
    localStorage.setItem("books", JSON.stringify(books));
    displayBooks();
}

// Edit book price
function editPrice(id) {
    const books = getBooks();
    const book = books.find(b => String(b.id) === String(id));

    if (!book) {
        alert("Book not found!");
        return;
    }

    if (book.status === "Sold") {
        alert("The price of a sold book cannot be changed.");
        return;
    }

    const input = prompt("Enter the new price:", book.price);

    if (input === null) return;

    const newPrice = Number(input);

    if (input.trim() === "" || !Number.isFinite(newPrice) || newPrice <= 0) {
        alert("Please enter a valid price greater than 0.");
        return;
    }

    book.price = newPrice;
    saveBooks(books);

    alert("Price updated successfully!");
}

// Delete a book post
function deleteBook(id) {
    const books = getBooks();
    const index = books.findIndex(b => String(b.id) === String(id));

    if (index === -1) {
        alert("Book not found!");
        return;
    }

    if (!confirm("Are you sure you want to delete this book?")) {
        return;
    }

    books.splice(index, 1);
    saveBooks(books);

    alert("Book deleted successfully!");
}

// Mark a book as Sold
function markSold(id) {
    const books = getBooks();
    const book = books.find(b => String(b.id) === String(id));

    if (!book) {
        alert("Book not found!");
        return;
    }

    if (book.status === "Sold") {
        alert("This book is already sold.");
        return;
    }

    if (!confirm("Mark this book as Sold? You cannot edit its price afterwards.")) {
        return;
    }

    book.status = "Sold";
    saveBooks(books);

    alert("Book marked as Sold successfully!");
}
