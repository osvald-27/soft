const mysql = require("mysql2");
const db = mysql.createConnection({
    host: "localhost", 
    user: "root",
    password: "",
    database: "login_system"
});

db.connect(err => {
    if (werr) throw err;
    console.log("MySQL Connected...");
});

module.exports = db;