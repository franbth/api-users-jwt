const jwt = require("jsonwebtoken");

const SECRET = "generadorDeFirma";

exports.verifyToken = (req, res, next) => {
    try {
        // leer header
        const authHeader = req.headers["authorization"];

        if (!authHeader) {
            return res.status(401).json({ error: "Token requerido" });
        }

        // formato: Bearer TOKEN
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({ error: "Token inválido" });
        }

        // verificar token
        const decoded = jwt.verify(token, SECRET);

        // guardar usuario en request
        req.user = decoded;

        next(); // continuar
    } catch (error) {
        return res.status(401).json({ error: "Token inválido" });
    }
};