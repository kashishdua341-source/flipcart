// product id --> product table (name title price discount)
// user id --> user table (name,email,password,)
// quantity 

const db = require('../Config/db.config');
const {DataTypes} = require ('sequelize');
const User = require('../Models/user.model')
const Product = require('../Models/product.model');

const Cart = db.define('Cart',{
    quantity:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue:1
    }
})
// user maping with cart store a userid
User.hasMany(Cart,{foreignKey:'userid'});
Cart.belongsTo(User,{foreignKey:'userid'});

// product maping with cart to fetch a data of product 
Product.hasMany(Cart,{foreignKey:'productid'})
Cart.belongsTo(User,{foreignKey:'productid'})
Cart.sync({force:false})
try{
    console.log('Cart table created')
}
catch(err){
    console.log('error',err)

}
module.exports= Cart