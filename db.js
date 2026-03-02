const Datastore = require("nedb-promises");
const path = require("path");
const fs = require("fs");

const dataDir = path.join(__dirname, "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const db = Datastore.create({
  filename: path.join(dataDir, "docs.db"),
  autoload: true,
});

module.exports = db;
