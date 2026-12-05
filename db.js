require('dotenv').config()
const mysql = require('mysql2/promise');
const dataBase_Password = process.env.dataBase_Password;

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: dataBase_Password,
    database: "application"
});

module.exports = db;