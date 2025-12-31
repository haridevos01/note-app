import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";


const router = express.Router()


//register 
router.post("/register",async(req,res)=>{
    const user = await User.create(req.body);
    res.json({message:"user registered"});
});

//login
router.post("/login",async(req,res)=>{
     const user = await User.findOne({email:req.body.email});
     if(!user) return res.status(400).json({error:"Invalid credentials "});

     const match = await bcrypt.compare(req.body.password,user.password)
     if(!match) return res.status(400).json({error:"Invalid credentials"});

     const token = jwt.sign({id:user._id},process.env.JWT_SECRET);
     res.json({token})
    })

    export default router;