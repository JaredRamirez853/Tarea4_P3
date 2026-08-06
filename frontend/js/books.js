const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "login.html";
}

document.getElementById("welcomeUser").textContent =
    `Welcome, ${user.username}`;

const API = "http://localhost:3000/api/books";

document
    .getElementById("btnSave")
    .addEventListener("click", saveBook);

loadBooks();

async function saveBook() {

    const id = document.getElementById("bookId").value;

    const book = {

        isbn: document.getElementById("isbn").value.trim(),

        title: document.getElementById("title").value.trim(),

        author: document.getElementById("author").value.trim(),

        year: document.getElementById("year").value,

        category: document.getElementById("category").value.trim()

    };

    if (
        !book.isbn ||
        !book.title ||
        !book.author ||
        !book.year ||
        !book.category
    ) {

        alert("All fields are required.");

        return;

    }

    let response;

    if (id === "") {

        response = await fetch(API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(book)

        });

    } else {

        response = await fetch(`${API}/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(book)

        });

    }

    const data = await response.json();

document.getElementById("message").textContent = data.message;

    if (data.success) {

        clearForm();

        loadBooks();

    }

}

async function loadBooks() {

    const response = await fetch(API);

    const books = await response.json();

    const table = document.getElementById("booksTable");

    table.innerHTML = "";

    books.forEach(book => {

        table.innerHTML += `

            <tr>

                <td>${book.isbn}</td>

                <td>${book.title}</td>

                <td>${book.author}</td>

                <td>${book.year}</td>

                <td>${book.category}</td>

                <td>

                    <button
                        class="edit"
                        id="edit-${book.id}"
                        onclick="editBook(${book.id},
                                           '${book.isbn}',
                                           '${book.title}',
                                           '${book.author}',
                                           '${book.year}',
                                           '${book.category}')">

                        Edit

                    </button>

                    <button
                        class="delete"
                        id="delete-${book.id}"
                        onclick="deleteBook(${book.id})">

                        Delete

                    </button>

                </td>

            </tr>

        `;

    });

}

function editBook(id, isbn, title, author, year, category) {

    document.getElementById("bookId").value = id;

    document.getElementById("isbn").value = isbn;

    document.getElementById("title").value = title;

    document.getElementById("author").value = author;

    document.getElementById("year").value = year;

    document.getElementById("category").value = category;

    document.getElementById("btnSave").textContent = "Update Book";

}

async function deleteBook(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) {

        return;

    }

    const response = await fetch(`${API}/${id}`, {

        method: "DELETE"

    });

    const data = await response.json();

document.getElementById("message").textContent = data.message;

    loadBooks();

}

function clearForm() {

    document.getElementById("bookId").value = "";

    document.getElementById("isbn").value = "";

    document.getElementById("title").value = "";

    document.getElementById("author").value = "";

    document.getElementById("year").value = "";

    document.getElementById("category").value = "";

    document.getElementById("btnSave").textContent = "Save Book";

    document.getElementById("message").textContent = "";

}