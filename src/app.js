//express
// middleware
//routes
//static files
//error handles

const express= require('express');
const path =require('path');

const app= express();
const notesRoutes= require('./routes/note.routes')
//middleware
app.use(express.json());
//stattic files
app.use(express.static(path.join(__dirname,'public')))

//add routes
app.use('/api/notes',notesRoutes)
module.exports=app;