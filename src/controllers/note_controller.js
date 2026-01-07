const Note =require('../models/note_model');

let createNote = (req,res)=>{
    console.log('BODY 👉', req.body); 
   const {title,content}=req.body;

   Note.createNote(title,content,(err,result)=>{
    if(err){
      console.error('SQL ERROR 👉', err); 
    return res.status(500).json(err);
}
 res.json({message:'Note created',id:result.insertId})
   })

   
}
let getNotes=(req,res)=>{
  Note.getallNotes((err,notes)=>{
    if(err) return res.status(500).json(err);
    res.json(notes)
  })
}
let deleteNote=async(req,res)=>{
 const {id}=req.params;
 Note.deleteNotes(id,(err)=>{
    if(err) return res.status(500).json(err);
    res.json({message:'Note deleted'})
 })
}
let upddateNotes=async(req,res)=>{
   const {id}=req.params;
   const {title, content}=req.body;
   Note.updateNotes(id,title,content,(err)=>{
    if(err)return res.status(500).json(err);
    res.json({message:'Note updated'})
   })
}
module.exports={createNote,getNotes,deleteNote,upddateNotes}