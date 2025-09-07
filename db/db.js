const mysql = require('mysql2');

const connection = mysql.createPool({
    host: "localhost",
    user: "root",
    password:"",
    database:"ecomarket"  // ✅ always mention db name
});

module.exports = connection;
