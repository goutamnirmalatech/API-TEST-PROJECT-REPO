const express = require("express");
const cors = require("cors");
require("dotenv").config();

const searchRoutes = require("./routes/searchRoutes");
const productRoutes = require("./routes/productRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", searchRoutes);
app.use("/api", productRoutes);


app.listen(3000, () => {
  console.log("Server running on port:3000");
});