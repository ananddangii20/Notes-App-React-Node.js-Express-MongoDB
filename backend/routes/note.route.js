import express from 'express';
import { createnote , getnote, updatenote , deletenote } from "../controllers/note.controller.js";


const router = express.Router();

router.post('/createnote' , createnote);
router.get('/readnote' ,getnote);
router.put('/updatenote/:id' , updatenote);
router.delete('/deletenote/:id' , deletenote);

export default router;