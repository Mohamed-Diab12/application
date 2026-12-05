const db = require('../db');

async function getUser(email,userPassword){
    const[user] = await db.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    )
    return user[0];
}

async function getAllUsers(){
    const[users] = await db.execute(
        "SELECT * FROM users"
    )
    return users;
}

async function createUser(email,userPassword,userName){
    const[user] = await db.execute(
        "INSERT INTO users(email,userPassword,userName) VALUES (?,?,?)",
        [email,userPassword,userName]
    )
    return user.insertId;
}

module.exports = {
    getUser,
    getAllUsers,
    createUser
}