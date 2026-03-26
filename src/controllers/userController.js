const userService = require("../services/userServices");

exports.createUser = async (req, res) => {
    try {
        const user = await userService.createUser(req.body);
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        await userService.deleteUser(id, req.user);

        res.status(200).json({ message: "Usuario eliminado" });
    } catch (error) {
        res.status(403).json({ error: error.message });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await userService.getUsers();
        res.status(200).json(users);
    } catch (error){
        res.status(404).json({error: error.message});
    }
};

exports.getUserById = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const user = await userService.getUsersById(id);

        res.status(200).json(user);
    } catch (error){
        res.status(404).json({ error: "Usuario no encontrado" });
    }
};

exports.getUserByEmail = async (req, res) => {
    try {
        const email = String(req.params.email);
        const user = await userService.getUserByEmail(email);

        res.status(200).json(user);
    } catch {
        res.status(404).json({error: "Usuario no encontrado"});
    }
};

exports.updateUser = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const data = req.body;

        const user = await userService.updateUser(id, data, req.user);
        res.status(200).json(user);
    } catch (error) {
    res.status(400).json({ error: error.message });
}
};

