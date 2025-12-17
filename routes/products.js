import express from "express";

const router = express.Router();

// GET /api/products
router.get("/", async (req, res) => {
  try {
    const db = req.app.locals.db;
    const collection = db.collection("products");

    // 🔹 Extraire les paramètres
    let { page = 1, limit = 10, category, search, sort } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    // 🔹 Construire le filtre
    const filter = {};

    // Filtrage par catégorie
    if (category) {
      filter.category = category;
    }

    // Recherche par title/description
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    // 🔹 Construire le tri
    let sortOption = {};
    if (sort) {
      const order = sort.startsWith("-") ? -1 : 1;
      const field = sort.replace("-", "");
      sortOption[field] = order;
    }

    // 🔹 Pagination
    const skip = (page - 1) * limit;

    // 🔹 Exécuter la requête
    const products = await collection
      .find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limit)
      .toArray();

    // 🔹 Nombre total de documents correspondant au filtre
    const total = await collection.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);

    // 🔹 Réponse JSON
    res.json({
      page,
      limit,
      total,
      totalPages,
      products,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

export default router;
