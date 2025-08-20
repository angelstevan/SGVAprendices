import expres from 'express';
import { agregarFicha, getAllFichas } from './fichas.controller.js';

const router = expres.Router();

router.get("/traerFichas", getAllFichas);
router.get("/agregarFicha", agregarFicha);

export default router;