import dbconn  from "../../config/dbconexion.js";

export async function traerFichasDB() {

    const [row] = await dbconn.query("SELECT * FROM ficha");

    return row;
}


export async function agregarFichaDB(data) {

    const nombre = data.nombre;

    const [fichaExiste] = dbconn.query("SELECT * FROM ficha WHERE nombre = ?",[nombre]);

    if(fichaExiste.length > 0){
        throw new error("la ficha ya se encuentra registrada");
    }

    const ficha = {
        nombre: data.nombre,
        fechaInicio: data.fechaInicio,
        fechaFin: data.fechaFin,
        jornada: data.jornada
    }

    const [resultado] = dbconn.query("INSERT INTO ficha SET ?",[ficha]);

    return resultado;
    
}

export async function updateFichaDB(id, data) {

    const nombre = data.nombre;

    const [fichaExiste] = dbconn.query("SELECT * FROM ");
    
}