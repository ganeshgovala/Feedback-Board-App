const fs = require("fs");
const path = require("path");
const db = require("./database");

const schemaPath = path.join(__dirname, "schema.sql");

const schema = fs.readFileSync(schemaPath, "utf-8");

db.exec(schema);

console.log("Database Initialized successfully");