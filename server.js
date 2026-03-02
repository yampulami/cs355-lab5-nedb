const express = require("express");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.post("/insert", async (req, res) => {
  try {
    const doc = req.body;

    if (!doc || typeof doc !== "object" || Array.isArray(doc)) {
      return res.status(400).json({ error: "Body must be a JSON object." });
    }

    const inserted = await db.insert(doc);
    res.json(inserted);
  } catch (err) {
    res.status(500).json({ error: err.message || "Insert failed." });
  }
});

app.post("/search", async (req, res) => {
  try {
    const query = req.body;

    if (!query || typeof query !== "object" || Array.isArray(query)) {
      return res.status(400).json({ error: "Body must be a JSON object." });
    }

    const results = await db.find(query);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message || "Search failed." });
  }
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
