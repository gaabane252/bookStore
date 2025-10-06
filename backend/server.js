const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bookRoutes = require("./routes/bookRoutes");


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://Localhost:27017/bookstore")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));


app.use("/api/books", bookRoutes);


app.listen(5000, () => console.log("Server running on port 5000"));
