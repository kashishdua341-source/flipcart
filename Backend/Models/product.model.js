// product name tittle description 
// price discount stock / quantity
// product images category 

const db = require('../Config/db.config');
const {DataTypes} = require ('sequelize')

const Product = db.define('Product',{

    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
     title:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true 
    },
     description:{
        type:DataTypes.STRING,
        allowNull:false
    },
    price:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
     discount:{
        type:DataTypes.INTEGER,
        allowNull:true
    },
    quantity:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    stock:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    images:{
        type:DataTypes.STRING,
        allowNull:false
    },
    category:{
        type:DataTypes.STRING,
        allowNull:false
    },

})
Product.sync({force:false})
try{
    console.log('Product table sync succesfull')
}
catch(err){
    console.log('error',err)
}
module.exports = Product