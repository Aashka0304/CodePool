const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ✅ middleware
app.use(cors());
app.use(express.json());

// ✅ ADD THIS LINE (for images)
app.use("/uploads", express.static("uploads"));

// ✅ routes
const memberRoutes = require("./routes/memberRoutes");
app.use("/api", memberRoutes);

// test route
app.get("/", (req, res) => {
    res.send("Server working");
});

// DB connection
mongoose.connect("mongodb://127.0.0.1:27017/teamDB")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});