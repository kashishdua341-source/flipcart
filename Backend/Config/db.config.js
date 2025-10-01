require('dotenv').config();
const Sequilze = require('sequelize');
const db = new Sequilze(process.env.dbname,process.env.dbusername,process.env.dbpassword,{
      host :process.env.host,
      dialect :'mysql'
})
module.exports=db