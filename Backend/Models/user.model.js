// name,email,password,mobile number,profile photos


const db = require('../Config/db.config');
const {DataTypes} = require ('sequelize')

const User = db.define('User',{

    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
     email:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    },
     password:{
        type:DataTypes.STRING,
        allowNull:false
    },
    phone:{
        type:DataTypes.STRING,
        allowNull:false
    },
     profilephoto:{
        type:DataTypes.STRING,
        allowNull:true
    },

})
User.sync({force:false})
try{
    console.log('User table sync succesfull')
}
catch(err){
    console.log('error',err)
}
module.exports = User