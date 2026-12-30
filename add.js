// Initialize the book posting form
document.addEventListener("DOMContentLoaded", () => {
    const bookForm = document.getElementById("bookForm");
    const message = document.getElementById("message");

    // Handle form submission
    bookForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Get input values
        const bookName = document.getElementById("bookName").value.trim();

        const courseCode = document.getElementById("courseCode")
            .value.trim().toUpperCase();

        const priceInput = document.getElementById("price").value.trim();

        const price = Number(priceInput);

        // Validate required fields
        if (!bookName || !courseCode || !priceInput) {
            showMessage("All fields are required.", "error");
            return;
        }

        // Validate price
        if (!Number.isFinite(price) || price <= 0) {
            showMessage("Price must be greater than 0.", "error");
            return;
        }

        // Create a new book object
        const book = {
            id: Date.now(),
            name: bookName,
            courseCode: courseCode,
            price: price,
            status: "Available"
        };

        // Retrieve existing books from localStorage
        const books = getBooks();

        // Add the new book
        books.push(book);

        // Clear search to show the newly added book
        document.getElementById("searchInput").value = "";

        // Save books and refresh the listing
        saveBooks(books);

        // Reset the form
        bookForm.reset();

        // Display success message
        showMessage("Book posted successfully!", "success");
    });

    // Display feedback messages
    let messageTimer;

    function showMessage(text, type) {
        clearTimeout(messageTimer);

        message.textContent = text;
        message.className = type;

        messageTimer = setTimeout(() => {
            message.textContent = "";
            message.className = "";
        }, 3000);
    }
});
