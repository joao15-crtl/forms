const express = require("express");
const app = express();
require("dotenv").config();


app.use(express.static("app/public"));


app.set("view engine", "ejs");
app.set("views", "./app/views");


app.use(express.urlencoded({ extended: true }));
app.use(express.json());


const rotas = require("./app/routes/router");
app.use("/", rotas);


app.listen(process.env.APP_PORT, () => {
  console.log(`Servidor ouvindo na porta ${process.env.APP_PORT}`);
  console.log(`http://localhost:${process.env.APP_PORT}`);
});
