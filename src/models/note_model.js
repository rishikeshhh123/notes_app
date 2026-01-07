const db=require('../config/db');

//insert
const createNote =(tittle,content,callback)=>{
    const sql ='INSERT INTO notes(title,content) VALUES(?,?)';
    db.query(sql,[tittle,content],callback)
}

//gell all notes

const getallNotes =(callback)=>{
    const sql ='SELECT * FROM  notes';
    db.query(sql,callback);
};

const updateNotes =(id ,tittle,content,callback)=>{
    const sql ='UPDATE notes SET title =? ,content =? WHERE id =?'
    db.query(sql, [tittle,content,id],callback);
}
const deleteNotes =(id,callback)=>{
    const sql ='DELETE FROM notes WHERE id =?';
    db.query(sql,[id],callback)
    

}

module.exports={
    createNote,getallNotes,updateNotes,deleteNotes
}