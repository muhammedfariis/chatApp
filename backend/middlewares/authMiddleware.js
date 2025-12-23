import jwt from "jsonwebtoken"
export const AuthMiddleware = (req , res , next)=>{
    try{
        const headers = req.headers.authorization
        if(!headers){
            return res.status(401).json({messege : "no token provided"})
        }

        const token = headers.split(" ")[1]
        if(!token){
            return res.status(401).json({messege : "Invalid Token"})
        }

        const decoded = jwt.verify(
            token,
            process.env.JWTTOKEN
            
        )

        req.user = decoded
        next()

    }catch(err){
        return res.status(401).json({messege : "TOKEN EXPIRED - 401" ,err})
    }
}