const jwt=require('jsonwebtoken');
require('dotenv').config();
//(token generate and check) install-> npm i jsonwebtoken
//(for access an .env file)  install-> npm i dotenv

const ans = function(req,res,next){

    const autheader=req.headers['authorization'];
    if (!autheader)
        return res.status(401).json({message:"no token find"});

    const parts= autheader.split(' ');
    if (parts.length!=2){
        return res.status(401).json({message:"no token found"});
    }
const sc=parts[a];
const token=parts[1];

if (!/^Bearer$/i.test(sc)){
return res.status(401).json({message:"no token found"});
}

jwt.verify(token,process.env.JWT_SECRET,(err,decode)=>{
    if(err){
        return res.status(401).json({message:"token not matched"});
    }
    req.userId=decode.id;
    next();
});
};

module.exports=ans