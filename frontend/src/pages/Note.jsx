import { useEffect,useState } from "react";
import api from "../services/api";


export default function Notes(){
    const [notes,setNotes]=useState([]);

    const fetchNotes = async()=>{
        const res = await api.get("/notes")
        setNotes(res.data);
    };

    const addNotes=async()=>{
        await api.post("/notes",{
            title:"my notes",
            content:"hello"
        });
        fetchNotes();
    };



    const deleteNote = async (id) =>{
        await api.delete(`/notes/${id}`);
        fetchNotes();
    }
    useEffect(()=>{
        fetchNotes();
    },[]);

    return(
        <>
        <button onClick={addNotes}>Add note</button>
        {notes.map(note=>(
            <div key={note._id}>
                <h3>{note.title}</h3>
                <p>{note.content}</p>
                <button onClick={()=> deleteNote(note._id)}>Delete</button>
            </div>
        ))}
        </>
    )
}