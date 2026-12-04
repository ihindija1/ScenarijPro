const { Sequelize } = require("sequelize");

const { MYSQL_URL, DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT } = process.env;
const options = { dialect: "mysql", logging: false };

if (!MYSQL_URL && (!DB_USER || !DB_PASSWORD || !DB_HOST)) {
  throw new Error("Set MYSQL_URL or configure DB_HOST, DB_USER, and DB_PASSWORD.");
}

const sequelize = MYSQL_URL
  ? new Sequelize(MYSQL_URL, options)
  : new Sequelize(DB_NAME || "wt26", DB_USER, DB_PASSWORD, {
      ...options,
      host: DB_HOST,
      port: Number(DB_PORT || 3306)
    });

module.exports = { sequelize };
