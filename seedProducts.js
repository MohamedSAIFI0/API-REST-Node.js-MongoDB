import { MongoClient } from "mongodb";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
const client = new MongoClient(MONGO_URI);

async function seedProducts() {
  try {
    // Connexion MongoDB
    await client.connect();
    console.log("Connecté à MongoDB");

    const db = client.db("product");
    const collection = db.collection("products");

    // Récupérer les produits depuis l'API
    const response = await axios.get("https://dummyjson.com/products");
    const products = response.data.products;

    console.log(` ${products.length} produits récupérés`);

    // Supprimer les anciens produits
    await collection.deleteMany({});
    console.log(" Collection products supprimée");

    // Insérer les nouveaux produits
    await collection.insertMany(products);
    console.log("Produits insérés avec succès");

  } catch (error) {
    console.error(" Erreur lors du seeding :", error);
  } finally {
    // Déconnexion MongoDB
    await client.close();
    console.log("MongoDB déconnecté");
  }
}

seedProducts();
