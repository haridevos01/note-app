import jwt from "jsonwebtoken";
export const auth = (req,res,next)=>{
    const header = req.headers.authorization;

    if(!header){
        return res.status(401).json({error:"No token"});

    }

    const token = header.startsWith("Bearer")
    ?header.split(" ")[1]
    :header;

    req.user = jwt.verify(token,process.env.JWT_SECRET);
    next();
}