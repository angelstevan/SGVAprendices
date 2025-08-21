import {
  getUsersDB,
  getUserporIdDB,
  createUserDB,
  updateUserDB,
  deleteUserDB,
  authUserDB,
  updateImgDB,
} from "./auth.model.js";

import { generarToken } from "../helpers/administrarToken.js";

export async function getAllUsers(req, res) {
  try {
    const users = await getUsersDB();
    res.status(200).send({
      status: "ok",
      data: users,
    });
  } catch (error) {
    res.status(500).send({
      status: "error",
      message: error.code + "=>" + error.message,
    });
  }
}

export async function getUserById(id) {
  try {
    const user = await getUserById(id);
    if (!aprendiz) {
      throw {
        status: "error",
        message: "usuario no encontrado.",
        statusCode: 404,
      };
    }
    res.status(200).send({
      status: "ok",
      data: user,
    });
  } catch (error) {
    res.status(500).send({
      status: "error",
      message: error.code + "=>" + error.message,
    });
  }
}

export async function createUser(req, res) {
  try {
    let data = req.body;
    // Aquí debes añadir validaciones de entrada de datos --- passport-u otra libreria  !!!!!

    const result = await createUserDB(data);
    res.status(200).send({
      status: "ok",
      data: result,
    });
  } catch (error) {
    res.status(500).send({
      status: "error",
      message: error.message,
    });
  }
}

export async function updateUser(id, data) {
  try {
    const result = await updateUserDB(id, data);
    if (result.affectedRows === 0) {
      throw {
        status: "error",
        message: "usuario no encontrado o no hubo cambios para actualizar.",
        statusCode: 404,
      };
    }
    res.status(200).send({
      status: "ok",
      data: result,
    });
  } catch (error) {
    res.status(500).send({
      status: "error",
      message: error.message,
    });
  }
}

export async function deleteUser(id) {
  try {
    const result = await deleteUserDB(id);
    if (result.affectedRows === 0) {
      throw {
        status: "error",
        message: "usuario no encontrado para eliminar.",
        statusCode: 404,
      };
    }
    res.status(200).send({
      status: "ok",
      data: result,
    });
  } catch (error) {
    res.status(500).send({
      status: "error",
      message: error.message,
    });
  }
}

export async function authUser(req, res) {
  try {
    let data = req.body;
    // Aquí debes añadir validaciones de entrada de datos --- passport-u otra libreria  !!!!!

    const user = await authUserDB(data);

    if(user){
      const token = generarToken(user[0], process.env.TOKEN_LIFE);

       res.status(200).send({
        status: "ok",
        usuario: user[0].user_email,
        foto: user[0].user_foto,
        token: token,
      });

    }

  } catch (error) {
    res.status(500).send({
      status: "error",
      message: error.message,
    });
  }
}

export async function subirImagen(req, res) {
  
  // tratamiento del archivo subido a la api 

  if(!req.file && !req.files){

    return res.status(404).send({
      status: "Error",
      message: "peticion es invaldia",
    });

  }

  // validamos la extension de archivo

  let archivo = req.file.originalname;
  let archivoSeparado = archivo.split(".");
  let extension = archivoSeparado[1];

  // comprobamos extension y actualizamos la DATABASE

  if(extension !== "png" && extension !== "jpg" && extension !== "PNG" && extension !== "JPG"){

    return res.status(400).send({
      status: "Error",
      message: "El formato de la imagen no es valida"

    });

  }else{
    // recibimos el parametro del id 

    let userID = req.params.id;

    // recibimos la rutade la imagen 

    let rutaImagen = req.file.filename;

    // actualizamos en la base de datos 

    let resultado = await  updateImgDB(rutaImagen, userID);

    //enviamos mensajes

    return res.status(200).send({
      status: "Ok",
      message: resultado,

    });
  }

}
