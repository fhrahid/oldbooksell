
// Display and search books
function displayBooks() {
    const books = getBooks();
    const bookList = document.getElementById("bookList");
    const searchInput = document.getElementById("searchInput");

    const searchTerm = searchInput.value.trim().toLowerCase();

    bookList.innerHTML = "";

    // Filter books by name or course code
    const filteredBooks = books.filter(book => {
        const name = (book.name || book.title || "").toLowerCase();
        const courseCode = (book.courseCode || "").toLowerCase();

        return name.includes(searchTerm) ||
               courseCode.includes(searchTerm);
    });

    // Handle empty results
    if (filteredBooks.length === 0) {
        const emptyState = document.createElement("div");
        emptyState.className = "empty-state";

        emptyState.textContent = books.length === 0
            ? "No books posted yet."
            : "No matching books found.";

        bookList.appendChild(emptyState);
        return;
    }

    // Display each book
    filteredBooks.forEach(book => {
        const bookCard = document.createElement("div");
        bookCard.className = "book-card";

        // Book header
        const header = document.createElement("div");
        header.className = "book-header";

        // Course code
        const courseCode = document.createElement("span");
        courseCode.className = "course-code";
        courseCode.textContent = book.courseCode;

        // Book status
        const status = document.createElement("span");
        status.className = book.status === "Sold"
            ? "status sold"
            : "status available";

        status.textContent = book.status || "Available";

        header.append(courseCode, status);

        // Book name
        const title = document.createElement("h3");
        title.textContent = book.name || book.title;

        // Book price
        const price = document.createElement("p");
        price.className = "book-price";
        price.textContent = "৳" + book.price;

        // Action buttons container
        const actions = document.createElement("div");
        actions.className = "book-actions";

        // Edit Price button
        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit Price";
        editButton.disabled = book.status === "Sold";
        editButton.onclick = () => editPrice(book.id);

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteBook(book.id);

        // Mark as Sold button
        const soldButton = document.createElement("button");
        soldButton.className = "sold-btn";
        soldButton.textContent = "Mark as Sold";
        soldButton.disabled = book.status === "Sold";
        soldButton.onclick = () => markSold(book.id);

        // Add buttons to container
        actions.append(editButton, deleteButton, soldButton);

        // Add elements to book card
        bookCard.append(header, title, price, actions);

        // Add book card to list
        bookList.appendChild(bookCard);
    });
}

// Initialize listing and live search
document.addEventListener("DOMContentLoaded", () => {
    displayBooks();

    document.getElementById("searchInput")
        .addEventListener("input", displayBooks);
});
