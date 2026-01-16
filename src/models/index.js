const sequelize = require("../config/database");
const Users = require("./user");

sequelize.sync({ alter: true })
    .then(() => {
        console.log("Todos os modelos foram sincronizados com sucesso..");
    }
    ).catch((error) => {
        console.error("Ocorreu um erro ao sincronizar os modelos:", error);
    })

module.exports = {
    Users
}