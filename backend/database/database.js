const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "library.db");

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("Error al conectar con la base de datos:", err.message);
    } else {
        console.log("Base de datos SQLite conectada.");

        createTables();
    }
});

function createTables() {

    db.serialize(() => {

        db.run(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL
            )
        `);

        db.run(`
            CREATE TABLE IF NOT EXISTS books (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                isbn TEXT UNIQUE NOT NULL,
                title TEXT NOT NULL,
                author TEXT NOT NULL,
                year INTEGER NOT NULL,
                category TEXT NOT NULL
            )
        `);

        db.run(`
            INSERT OR IGNORE INTO users(username,password)
            VALUES('admin','admin123')
        `);

        db.run(`
            INSERT OR IGNORE INTO books(isbn, title, author, year, category)
            VALUES
            ('9780132350884', 'Clean Code', 'Robert C. Martin', 2008, 'Programming'),
            ('9780137081073', 'The Clean Coder', 'Robert C. Martin', 2011, 'Programming'),
            ('9780134494166', 'Clean Architecture', 'Robert C. Martin', 2017, 'Software Engineering'),
            ('9780201616224', 'The Pragmatic Programmer', 'Andrew Hunt & David Thomas', 1999, 'Programming'),
            ('9780131103627', 'The C Programming Language', 'Brian W. Kernighan & Dennis Ritchie', 1988, 'Programming'),
            ('9780134685991', 'Effective Java', 'Joshua Bloch', 2018, 'Java'),
            ('9781491950296', 'Learning React', 'Alex Banks & Eve Porcello', 2020, 'Web Development'),
            ('9781492056355', 'Designing Data-Intensive Applications', 'Martin Kleppmann', 2017, 'Databases'),
            ('9781617294136', 'Spring in Action', 'Craig Walls', 2018, 'Java'),
            ('9780596007126', 'Head First Design Patterns', 'Eric Freeman & Elisabeth Robson', 2004, 'Software Engineering')
        `);

    });

}
module.exports = db;