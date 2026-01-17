const jwt = require("jsonwebtoken");

function login(req, res) {
    // Lógica de login aqui
    try {     
        const user = req.user
    
        const token = jwt.sign(
            { id: user.id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
    
        return res.send({ 
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            }
         });
    } catch (error) {
        return res.status(500).send({ message: "Erro ao fazer login", error: error.message });
    }

}

function tokenValidation(req, res) {
    const token = req.headers['authorization'];

    if (!token) {
        return res.status(401).send({ message: "Token não fornecido" });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).send({ message: "Token inválido" });
        }

        return res.send({ message: "Usuário autenticado", user: decoded.username });
    });
}

module.exports = {
    login,
    tokenValidation
};