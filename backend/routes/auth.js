const express = require("express");
const router = express.Router();
const db = require("../database/database");

router.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            success: false,
            message: "Todos los campos son obligatorios."
        });
    }

    db.get(
        "SELECT * FROM users WHERE username = ? AND password = ?",
        [username, password],
        (err, user) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Error del servidor."
                });
            }

            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: "Usuario o contraseña incorrectos."
                });
            }

            res.json({
                success: true,
                message: "Login exitoso",
                user: {
                    id: user.id,
                    username: user.username
                }
            });

        }
    );

});

module.exports = router;