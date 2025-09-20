require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

const dbURI = process.env.MONGO_URI || "mongodb://database:27017/mydatabase";

mongoose
  .connect(dbURI)
  .then(() => console.log("MongoDB connected successfully."))
  .catch((err) => console.error("MongoDB connection error:", err));

app.get("/api", (req, res) => {
  res.json({ message: "Hello from the MERN backend!" });
});

const PORT = process.env.PORT || 81;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
