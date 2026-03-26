const db = require("../config/db");

exports.create = async (user) => {
    const [result] = await db.query(
        "INSERT INTO users (email, password, nombre, tipo) VALUES (?, ?, ?, ?)",
        [user.email, user.password, user.nombre, user.tipo]
    );

    return {
        id: result.insertId,
        email: user.email,
        nombre: user.nombre,
        tipo: user.tipo
    };
};



exports.getByEmail = async (email) => {
    const [rows] = await db.query(
        "SELECT id, email, password, nombre, estado, fecha_creacion, tipo FROM users WHERE email = ?",
        [email]
    );
    return rows[0];
};

exports.getAll = async () => {
    const[rows] = await db.query (
        "SELECT id, email, nombre, estado, fecha_creacion, tipo  FROM users WHERE estado = true"
    );
    return rows;
};

exports.getById = async (id) => {
    const [rows] = await db.query (
        "SELECT id, email, nombre, estado, fecha_creacion, tipo FROM users WHERE id = ? AND estado = true",
        [id]
    );
    return rows[0]
};

exports.update = async (id, data) => {
    const fields = [];
    const values = [];

    if (data.email !== undefined){
        fields.push("email = ?");
        values.push(data.email);
    }

    if (data.nombre !== undefined){
        fields.push("nombre = ?");
        values.push(data.nombre);
    }

    if (data.password !== undefined){
        fields.push("password = ?");
        values.push(data.password);
    }

    /* if (data.estado !== undefined){
        fields.push("estado = ?")
        values.push(data.estado)
    } */

    if (data.tipo !== undefined){
        fields.push("tipo = ?")
        values.push(data.tipo)
    } 

    if (fields.length === 0) {
        throw new Error("No hay campos para actualizar");
    }

    const query = `
        UPDATE users 
        SET ${fields.join(", ")} 
        WHERE id = ?
    `;

    values.push(id);

    await db.query(query, values);

};

exports.delete = async (id) => {
    await db.query(
        "UPDATE users SET estado = false WHERE ID = ?",
        [id]
    );
    return {message: "Usuario eliminado"};
};
