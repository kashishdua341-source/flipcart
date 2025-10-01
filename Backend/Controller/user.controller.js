const User = require('../Models/user.model')
const jWT = require('jsonwebtoken')


// Token generate function
const generateToken = (response)=>{
    return jWT.sign({id:response.id},
        process.env.jWT_SECRET,{
            expiresIn:process.env.jWT_EXPIRES_IN
        });
};


const create =async (req,res)=>{
    try{
        const email=req.body.email
        const check = await User.findOne({where:{email}})
        if (check)
            return res.status(400).json({message:'email already register pls login'})
        
    
         const response =await User.create (req.body);
         const token = generateToken(response);
        res.status(200).json ({success:"successfull", data:response,token})
}
 catch(error){
    res.status(500).json("error",error)
}
}
//Login condition check email and password
const login = async (req,res)=>{
    try{
        //check email present in database or not
        const email=req.email
        const check =await User.findOne({where:{email}})
        if(!check)
            return res.status(400).json({
          message:'email not found pls register now'
        })
        //password check karna ki database m present password
        // match kar rha h ki nhi user k enter password se

        if(check.password!== req.password){
            return res.status(400).json ({
                message:'Invalid password'
            })
            //generate token 
                const token = generateToken(check);

        }
        res.status(200).json({success:"successfull",data:check,token})
    }
    catch(error){
        res.status(500).json("error",error)
    }
}
module.exports={create,login}