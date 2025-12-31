import express from "express";
import Note from "../models/Note.js";
import {auth} from "../middleware/authMiddleware.js";

const router = express.Router();

//create note
router.post("/",auth,async(req,res)=>{
    const note = await Note.create({
        user:req.user.id,
        title:req.body.title,
        content:req.body.content
    });
    res.json(note);
});

//get user notes
router.get("/",auth,async(req,res)=>{
    const notes = await Note.find({user:req.user.id});
    res.json(notes);
});

//delete route
router.delete("/:id",auth,async(req,res)=>{
    const note = await Note.findById(req.params.id);

    if(!note) return res.status(404).json({error:"Not found"})

        if(note.user.toString() !== req.user.id){
            return res.status(403).json({error:"Not allowed"})
        }
        await note.deleteOne();
        res.json({message:"note deleted"})
})

export default router;
