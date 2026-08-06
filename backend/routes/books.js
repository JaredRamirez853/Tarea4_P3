const express = require("express");
const router = express.Router();
const db = require("../database/database");

// ==========================
// Obtener todos los libros
// ==========================
router.get("/books", (req, res) => {

    db.all(
        "SELECT * FROM books ORDER BY id DESC",
        [],
        (err, rows) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: err.message
                });

            }

            res.json(rows);

        }
    );

});

// ==========================
// Crear libro
// ==========================
router.post("/books", (req, res) => {

    const {
        isbn,
        title,
        author,
        year,
        category
    } = req.body;

    if (
        !isbn ||
        !title ||
        !author ||
        !year ||
        !category
    ) {

        return res.status(400).json({
            success: false,
            message: "All fields are required."
        });

    }

    db.run(

        `INSERT INTO books
        (isbn,title,author,year,category)
        VALUES(?,?,?,?,?)`,

        [
            isbn,
            title,
            author,
            year,
            category
        ],

        function (err) {

            if (err) {

                if (err.message.includes("UNIQUE")) {

                    return res.status(400).json({

                        success: false,
                        message: "ISBN already exists."

                    });

                }

                return res.status(500).json({

                    success: false,
                    message: err.message

                });

            }

            res.json({

                success: true,
                message: "Book created successfully."

            });

        }

    );

});

// ==========================
// Actualizar libro
// ==========================
router.put("/books/:id", (req, res) => {

    const {
        isbn,
        title,
        author,
        year,
        category
    } = req.body;

    db.run(

        `UPDATE books
        SET
            isbn=?,
            title=?,
            author=?,
            year=?,
            category=?
        WHERE id=?`,

        [
            isbn,
            title,
            author,
            year,
            category,
            req.params.id
        ],

        function (err) {

            if (err) {

                return res.status(500).json({

                    success: false,
                    message: err.message

                });

            }

            res.json({

                success: true,
                message: "Book updated successfully."

            });

        }

    );

});

// ==========================
// Eliminar libro
// ==========================
router.delete("/books/:id", (req, res) => {

    db.run(

        "DELETE FROM books WHERE id=?",

        [req.params.id],

        function (err) {

            if (err) {

                return res.status(500).json({

                    success: false,
                    message: err.message

                });

            }

            res.json({

                success: true,
                message: "Book deleted successfully."

            });

        }

    );

});

module.exports = router;