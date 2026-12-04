
require("dotenv").config();

const express = require("express");
const { MongoClient } = require("mongodb");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

let client;

app.use(express.static(__dirname));

app.get("/api/productos", async (req, res) => {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("Falta MONGODB_URI");
    }

    if (!client) {
      client = new MongoClient(uri);
    }

    await client.connect();

    const db = client.db("comercial_db");

    const productos = await db
      .collection("productos")
      .find({})
      .toArray();

    res.status(200).json({
      mensaje: "Consulta exitosa",
      total: productos.length,
      productos
    });

  } catch (error) {
    console.error("Error:", error);

    res.status(500).json({
      error: "Error al consultar MongoDB",
      detalle: error.message
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor funcionando en puerto ${PORT}`);
});
