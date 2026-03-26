const userRepository = require("../repositories/userRepository");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET = "generadorDeFirma"; // después lo movemos a .env

exports.login = async (email, password) => {
    // 1. buscar usuario
    const user = await userRepository.getByEmail(email);

    if (!user) {
        throw new Error("Credenciales inválidas");
    }

    // 2. comparar password
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
        throw new Error("Credenciales inválidas");
    }

    // 3. generar token
    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
            tipo: user.tipo
        },
        SECRET,
        { expiresIn: "1h" }
    );

    return token;
};