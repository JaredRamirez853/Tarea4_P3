const express = require("express");
const cors = require("cors");

require("./database/database");

const authRoutes = require("./routes/auth");
const bookRoutes = require("./routes/books");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api", bookRoutes);

app.get("/", (req, res) => {
    res.send("Library Management System API");
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});