const bcrypt = require("bcrypt");
const { Users } = require("../models");

async function validateUser(req, res, next) {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res
        .status(400)
        .send({ message: "Todos os campos são obrigatórios" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).send({ message: "Email inválido" });
    }

    if (password.length < 6) {
        return res
        .status(400)
        .send({ message: "A senha deve ter pelo menos 6 caracteres" });
    }

    try {
        const existUser = await Users.findOne({ where: { email } });
        if (existUser) {
        return res.status(400).send({ message: "Email já cadastrado" });
        }

        
    } catch (error) {
        return res
        .status(500)
        .send({ message: "Erro ao validar usuário", error: error.message });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    req.body.password = hashedPassword;

    next();
}

module.exports = {
  validateUser,
};
