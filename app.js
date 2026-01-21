const express = require("express");
const db = require('./utils/db-connection')
const app = express();
const studentRouter = require('./routes/studentRoute')

app.use(express.json())
app.get("/", (req, res) => {
  res.send("<h1>Hello world</h1>");
});

app.use('/students',studentRouter)

app.listen(3000, (err) => {
  console.log("SERVER IS RUNNING");
});
