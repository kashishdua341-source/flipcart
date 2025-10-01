const cors = require('cors');
const express = require('express');
const db= require('./Config/db.config') 
const product =require('./Models/product.model');
const Cart= require('./Models/cart.model');
const User=require('./Models/user.model');
//import user routes
const userroutes = require('./Routes/user.routes')

const app= express();

app.use(express.json());
app.use(cors());

app.use('/api',userroutes)
db.sync({force:false})
 try{
    console.log('database syn succfull')
 }
catch(error){
    console.log('error')
}

app.listen(8000,()=>
    console.log("server running a port number 5000")
)