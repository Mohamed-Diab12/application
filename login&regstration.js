const express = require('express');

const app = express();

app.use(express.json())

const authRoutes = require('./routes/userRoutes');

app.use(authRoutes);

app.listen(5000,() =>{
    console.log("start port 5000")
})