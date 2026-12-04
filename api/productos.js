
const { MongoClient } = require("mongodb");

let clientPromise;

module.exports = async function (req, res) {

  // Aceptar unicamente solicitudes GET
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");

    return res.status(405).json({
      error: "Metodo no permitido. Solo se acepta GET."
    });
  }

  try {

    // Obtener la URI desde las variables de entorno
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("No se encontro MONGODB_URI");
    }

    // Crear la conexion con MongoDB
    if (!clientPromise) {
      const client = new MongoClient(uri);
      clientPromise = client.connect();
    }

    const client = await clientPromise;

    // Seleccionar la base de datos
    const database = client.db("comercial_db");

    // Seleccionar la coleccion
    const collection = database.collection("productos");

    // Consultar todos los documentos
    const productos = await collection
      .find({})
      .toArray();

    // Responder con los resultados
    return res.status(200).json({
      mensaje: "Consulta realizada correctamente",
      total: productos.length,
      productos: productos
    });

  } catch (error) {

    console.error("Error en la consulta:", error);

    // Permitir intentar una nueva conexion si fallo
    clientPromise = null;

    return res.status(500).json({
      error: "No fue posible consultar la base de datos"
    });

  }

};
