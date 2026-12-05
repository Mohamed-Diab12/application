require ('dotenv').config();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const userDataAccess = require('../data_access/userDataAccess');

const SECRET_KEY = process.env.API_KEY;


async function registration(req,res){
    const{email,userPassword,userName} = req.body

    if(!email || !userPassword || !userName){
        return res.json({
            message: "Email & password and user name are required"
        })
    }

    const user = await userDataAccess.getUser(email,userPassword)
    if(user){
        return res.json({
            message: "Email already exists"
        })
    }

    if(userName.length < 4 || userName.length > 30){
        return res.josn({
            message: "User name must be between 4 and 30 characters"
        })
    }

    if(userPassword.length < 8 || userPassword.length > 70){
        return res.json({
            message: "Password must be between 8 and 70 characters"
        })
    }

    const hashedPassword = await bcrypt.hash(userPassword,10)
    const result = await userDataAccess.createUser(email,hashedPassword,userName)
    const token = jwt.sign(
        {email: email, userName: userName},
        SECRET_KEY,
        {expiresIn: '5m'}
    )

    return res.send(token)
}


async function login(req,res){
    
}


module.exports = {
    registration,
    login
}