const Users = require("../models/user");

async function createUser(req, res) {

    try {
        const user = await Users.create(req.body);
    
        res.status(201).send({ message: "Usuário criado com sucesso", user });
    } catch (error) {
        res.status(500).send({ message: "Erro ao criar usuário", error: error });
    }
    
}

module.exports = {
    createUser,
};