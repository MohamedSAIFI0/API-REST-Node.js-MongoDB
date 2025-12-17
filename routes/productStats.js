import express from "express";

const router = express.Router();

// GET /api/products/stats
router.get("/", async (req, res) => {
  try {
    const db = req.app.locals.db;
    const collection = db.collection("products");

    // --------------------------
    // 6.1 Statistiques globales par catégorie
    // --------------------------
    const statsByCategory = await collection.aggregate([
      {
        $group: {
          _id: "$category",
          totalProducts: { $sum: 1 },
          averagePrice: { $avg: "$price" },
          maxPrice: { $max: "$price" },
          minPrice: { $min: "$price" }
        }
      },
      { $sort: { averagePrice: -1 } },
      {
        $project: {
          _id: 0,
          categoryName: "$_id",
          totalProducts: 1,
          averagePrice: { $round: ["$averagePrice", 2] },
          maxPrice: 1,
          minPrice: 1
        }
      }
    ]).toArray();

    // --------------------------
    // 6.2 Meilleurs produits par rating (>500$)
    // --------------------------
    const topRatedProducts = await collection.aggregate([
      { $match: { price: { $gt: 500 } } },
      { $sort: { rating: -1 } },
      { $limit: 5 },
      {
        $project: {
          _id: 0,
          title: 1,
          price: 1,
          rating: 1
        }
      }
    ]).toArray();

    // --------------------------
    // 6.3 Statistiques par marque (brand)
    // --------------------------
    const statsByBrand = await collection.aggregate([
      {
        $group: {
          _id: "$brand",
          totalStock: { $sum: "$stock" },
          totalValue: { $sum: { $multiply: ["$price", "$stock"] } }
        }
      },
      {
        $project: {
          _id: 0,
          brand: "$_id",
          totalStock: 1,
          totalValue: 1
        }
      }
    ]).toArray();

    // --------------------------
    // Réponse finale
    // --------------------------
    res.json({
      statsByCategory,
      topRatedProducts,
      statsByBrand
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur lors du calcul des stats" });
  }
});

export default router;
