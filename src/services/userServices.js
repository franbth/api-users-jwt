const userRepository = require("../repositories/userRepository");
const bcrypt = require("bcrypt");

exports.createUser = async (data) => {
    if (!data.email || !data.password || !data.nombre) {
        throw new Error("Faltan datos obligatorios");
    }
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // evitar que creen usuarios como admin directamente
    const newUser = {
        email: data.email,
        password: hashedPassword,
        nombre: data.nombre,
        tipo: "user" 
    };

    const existing = await userRepository.getByEmail(data.email);
    if (existing) {
        throw new Error("El email ya existe");
    }

    return await userRepository.create(newUser);
};

exports.deleteUser = async (id, currentUser) => {
    if (currentUser.tipo !== "admin") {
        throw new Error("No autorizado");
    }

    const user = await userRepository.getById(id);

    if (!user) {
        throw new Error("Usuario no encontrado");
    }

    await userRepository.delete(id);
};

exports.getUsers = async() => {
    const users = await userRepository.getAll();

    if (!users || users.lenght == 0) {
        throw new Error("No hay usuarios");
    }
    return users;
};

exports.getUsersById = async (id) => {
    const user = await userRepository.getById(id);

    if (!user) {
        throw new Error("No existe ese usuario");
    }
    return user;
};

exports.getUserByEmail = async (email) => {
    const user = await userRepository.getByEmail(email);

    if (!user) {
        throw new Error("No existe ese usuario");
    }
    return user;
};

exports.updateUser = async (id, data, currentUser) => {
    const existingUser = await userRepository.getById(id);

    if(!existingUser) {
        throw new Error("Usuario no encontrado");
    }

if (!data || Object.keys(data).length === 0) {
        throw new Error("No hay datos para actualizar");
    }

if (currentUser.tipo !== "admin" && currentUser.id !== id) {
        throw new Error("No autorizado");
    }
await userRepository.update(id, data);
return await userRepository.getById(id);
};