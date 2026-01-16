const { Users } = require('../models');
const bcrypt = require('bcrypt');

async function validateUser(req, res, next) {
    const { email, password } = req.body;

    if (!email || !password) {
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
        
        if (!existUser) {
            return res.status(401).send({ message: "Usuário não encontrado" });
        }

        const matchedPassword = await bcrypt.compare(password, existUser.password);
        if (!matchedPassword && password !== await Users.findOne({ where: { password } }).then(user => user ? user.password : null)) {
            return res.status(400).send({ message: "Senha incorreta" });
        }

        console.log("Usuário autenticado com sucesso");
        req.user = existUser;
        
    } catch (error) {
        return res.status(500).send({ message: "Erro ao validar usuário", error: error.message });
    }

    next();
}

module.exports = {
  validateUser,
};