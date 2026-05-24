const jwt=require('jsonwebtoken')

 

const Authmiddleware=(req,res,next)=>{
    try{

        const {token}=req.headers

        if(!token){
            return res.status(406).json("token is not authorized")
        }
        
        else{
        const tokenverify=jwt.verify(token,process.env.JWT_SECRET)
        
        console.log(tokenverify);

        req.payload=tokenverify.userId
        console.log(req.payload);
        
        next()
        


        }

    }
    catch(err){
        console.log(err);
         res.status(401).json(err)
        
    }

}

module.exports=Authmiddleware
       