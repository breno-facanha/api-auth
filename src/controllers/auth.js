const jwt = require("jsonwebtoken");
const Users = require("../models/user");

async function login(req, res) {
    try {     
        const user = req.user
    
        const token = jwt.sign(
            { id: user.id, username: user.username, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1min' }
        );

        const refreshToken = jwt.sign(
            { id: user.id, username: user.username, email: user.email },
            process.env.JWT_REFRESH_SECRET,
            { expiresIn: '7d' }
        );

        await Users.update(
            { refreshToken: refreshToken },
            { where: { id: user.id } }
        );
    
        return res.send({ 
            token,
            refreshToken,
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

async function refreshToken(req, res) {
    const { refreshToken } = req.body;

    console.log("Refresh Token recebido:", refreshToken);

    if (!refreshToken) {
        return res.status(401).send({ message: "Refresh token não fornecido" });
    }

    jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, async (err, decoded) => {
        if (err) {
            return res.status(403).send({ message: "Refresh token inválido" });
        }

        if (!decoded || !decoded.id) {
            return res.status(403).send({ message: "Refresh token inválido" });
        }

        const user = await Users.findOne({ where: { id: decoded.id } });
        if (!user || user.refreshToken !== refreshToken) {
            return res.status(403).send({ message: "Refresh token inválido" });
        }

        if (!user) {
            return res.status(404).send({ message: "Usuário não encontrado" });
        }
        
        const newToken = jwt.sign(
            { id: decoded.id, username: decoded.username, email: decoded.email },
            process.env.JWT_SECRET,
            { expiresIn: '1min' }
        );

        const newRefreshToken = jwt.sign(
            { id: decoded.id, username: decoded.username, email: decoded.email },
            process.env.JWT_REFRESH_SECRET,
            { expiresIn: '7d' }
        );

        Users.update(
            { refreshToken: newRefreshToken },
            { where: { id: decoded.id } }
        );

        return res.send({ 
            token: newToken,
            refreshToken: newRefreshToken,
                user: {
                    id: decoded.id,
                    username: decoded.username,
                    email: decoded.email
                }
            });
    });
}

function tokenValidation(req, res) {
    const token = req.headers['authorization'];

    console.log("Token recebido:", token);

    if (!token) {
        console.log("Nenhum token fornecido");
        return res.status(401).send({ message: "Token não fornecido" });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            console.log("Token inválido:", err.message);
            return res.status(403).send({ message: "Token inválido" });
        }

        return res.status(200).send({ message: "Usuário autenticado", userName: decoded.username });
    });
}


module.exports = {
    login,
    tokenValidation,
    refreshToken
};