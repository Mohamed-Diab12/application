const express = require('express');
const mysql = require('mysql2/promise');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const app = express()
const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "2007",
    database: "application"
});

app.use(express.json())

const JWT_SECRET = 'hodihq;9h40wfam;dehf-001'

app.get('/',(req,res) =>{
    res.status(200).send('server is running')
})


app.post('/registration', async(req,res) =>{
    const{email,userPassword,userName} = req.body

    if(!email || !userPassword || !userName){
        res.status(400).send("Email & password and user name are required")
        return
    }

    const[users] = await db.execute("SELECT userName FROM users WHERE email = ?",[email])
    if(users > 0){
        res.send("Email are registered")
    }

    if(userName.length < 4 || userName.length > 30){
        res.send("User name must be between 4 and 30 characters")
        return
    }

    if(userPassword.length < 8 || userPassword.length > 70){
        res.send("Password must be between 8 and 70 characters")
        return
    }

    const[result] = await db.execute("INSERT INTO users(email,userPassword,userName) VALUES(?,?,?)",[email,userPassword,userName])
    const token = jwt.sign(
        {email: email, userName: userName},
        JWT_SECRET,
        {expiresIn: '5m'}
    )
    return res.send(token)
})


app.post('/login', async(req,res) =>{
    const { email, userPassword} = req.body

    if(!email || !userPassword){
        res.send("Email and password are required")
        return
    }

    const[users] = await db.execute("SELECT email , userPassword , userName FROM users WHERE email = ?", [email])
    if(users.length === 0){
        res.send("email or password is wrong")
        return
    }
    
    const user = users[0]
    if(user.userPassword != userPassword){
        res.send("email or password is wrong")
        return    
    }
    const token = jwt.sign(
        {email: email, userName: userName},
        JWT_SECRET,
        {expiresIn: '5m'}
    )
    return res.send(token)
})

app.get('/profile', async(req,res) =>{
    
})

app.get('/users', async(req,res) =>{
    const[users] = await db.execute("select * from users")
    if(users.length === 0){
        res.send("There are no users")
        return
    }
    res.send(users)
})

app.listen(5000,() =>{
    console.log("start port 5000")
})