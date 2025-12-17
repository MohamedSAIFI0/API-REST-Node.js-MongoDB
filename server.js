import express from "express";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";
import productsRouter from "./routes/products.js"; 
import productStatsRouter from "./routes/productStats.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// MongoClient
const client = new MongoClient(MONGO_URI);

async function startServer() {
  try {
    await client.connect();
    console.log("Connecté à MongoDB");

    const db = client.db("product");
    app.locals.db = db;

    // Middlewares
    app.use(express.json());

    // Routes
    app.use("/api/products", productsRouter);
    app.use("/api/products/stats", productStatsRouter);

    // Route test
    app.get("/", (req, res) => {
      res.send("API MongoDB opérationnelle");
    });

    app.listen(PORT, () => {
      console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Erreur de connexion MongoDB :", error);
    process.exit(1);
  }
}

startServer();
