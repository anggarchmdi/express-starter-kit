const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    process.env.DB_Database,
    process.env.DB_USERNAME,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT || 'mysql',
        logging: false,
    }
);

module.exports = sequelize;