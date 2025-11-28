const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());

app.get("/api/products", (req, res) => {
  res.json([
    { id: 1, name: "Laptop", price: 55000 },
    { id: 2, name: "Smartwatch", price: 3999 },
    { id: 3, name: "Headphones", price: 2500 }
  ]);
});

app.listen(5000, () => console.log("Backend running on port 5000"));
