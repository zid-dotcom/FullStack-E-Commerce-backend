const jwt =require('jsonwebtoken')


const AuthAdminMiddleware=(req,res,next)=>{
    try{
        const {atoken}=req.headers
        if(!atoken){
            return res.status(406).json("token is not authorised ")
        }
        else{
             const tokenverify=jwt.verify(atoken,process.env.JWT_SECRET)
        console.log(tokenverify);
        next()

        }
       


        

    }
    catch(err){
        console.log(err);
        res.status(406).json(err)
        
    }
}

module.exports=AuthAdminMiddleware