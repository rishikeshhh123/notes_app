const express=require('express');
const router =express.Router();
const noteController =require('../controllers/note_controller')

router.post('/',noteController.createNote);
router.get('/',noteController.getNotes);
router.put('/:id',noteController.upddateNotes);
router.delete('/:id',noteController.deleteNote);

module.exports=router;