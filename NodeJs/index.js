const express = require("express");
const path = require("path");
const publicPath = path.join(__dirname, "/public");
const app = express();

app.use(express.static(publicPath));
app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get("/about", (req, res) => {
    res.send("This is about page!");
});

app.get("/myFile", (req, res) => {
    res.sendFile(`${publicPath}/mypage.html`);
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000/");
});