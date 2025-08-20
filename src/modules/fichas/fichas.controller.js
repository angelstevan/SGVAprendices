import { agregarFichaDB, traerFichasDB } from './fichas.model.js';

export async function getAllFichas(req,res) {
    
    try {
        
        const ficha = await traerFichasDB();
        res.status(200).send({
            status: "OK",
            data: ficha
        })

    } catch (error) {

        res.status(500).send({
            status: "Error",
            message: error.message
        })
        
    }

}

export async function agregarFicha(req,res) {

    try {

        const data = req.body;

        const agregarFicha = await agregarFichaDB(data);

        res.status(200).send({
            status: "OK",
            data: agregarFicha
        });
        
    } catch (error) {

        res.status(500).send({
            status: "Error",
            message: error.message
        })
        
    }
    
}