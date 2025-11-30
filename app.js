const express = require("express");
const homeRoute = require("./src/routes/home");
const aboutRoute = require("./src/routes/about");
const contactRoute = require("./src/routes/contact");
const app = express();
const fs = require("fs"); // Import modul File System
const port = 3000;

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.use("/", homeRoute);
app.use("/contact", contactRoute);
app.use("/about", aboutRoute);

app.listen(port, () => {
  console.log(`listening at http://localhost:${port}`);
});
