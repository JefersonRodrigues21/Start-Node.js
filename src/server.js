import express from "express";

import data from "./data.js";

const app = express();
const port = 3333;

app.use(express.json()); //middleware to parse JSON

app.listen(port, () => {
  //start server
  console.log(`server is running on port ${port}...`);
});

app.get("/", (req, res) => {
  //test route
  res.status(200).json({ success: true, msg: "Hello, i'm START NODE!" });
});

app.get("/frutas", (req, res) => {
  res.status(200).json({ success: true, data: data });
});

app.post("/frutas", (req, res) => {
  const dataRequest = req.body;

  if (!dataRequest.fruta) {
    return res
      .status(400)
      .json({ success: false, msg: "Campo fruta é obrigatório!" });
  }

  if (dataRequest.fruta.length < 3) {
    return res
      .status(400)
      .json({
        success: false,
        msg: "Campo fruta deve ter no mínimo 3 caracteres!",
      });
  }

  data.push(dataRequest.fruta);

  res.status(200).json({ success: true, msg: "Fruta cadastrada com sucesso!" });
});

app.delete("/frutas", (req, res) => {
  const { fruta } = req.body;

  const index = data.findIndex((item) => item === fruta);

  data.splice(index, 1);

  res.status(200).json({ success: true, msg: "Fruta excluída com sucesso!" });
});

app.put("/frutas/:fruta", (req, res) => {
  const { fruta } = req.params;
  const { novaFruta } = req.body;

  const index = data.findIndex((item) => item === fruta);

  data[index] = novaFruta;

  res
    .status(200)
    .json({ success: true, msg: "Fruta atualizada com sucesso!", fruta });
});
