require("dotenv").config();

const express = require("express");
require("./models/db");

const pasteRoutes = require("./routes/pasteRoutes");

const app = express();

// view engine
app.set("view engine", "ejs");
app.set("views", "src/views");

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("src/public"));

// routes
app.use("/paste", pasteRoutes);

// home page
app.get("/", (req, res) => {
    res.render("index");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
