import express from "express";

import data from "./data.js";
import validateFruta from "./middleware/validate-fruta.js";
import existFruta from "./middleware/exist-fruta.js";

const app = express();
const port = 3333;

app.use(express.json()); //middleware to parse JSON

app.listen(port, () => {
  console.log(`server is running on port ${port}...`);
});

app.get("/", (req, res) => {
  res.status(200).json({ success: true, msg: "Hello, i'm START NODE!" }); // test route
});

app.get("/frutas", (req, res) => {
  res.status(200).json({ success: true, data: data });
});

app.post("/frutas", validateFruta, (req, res) => {
  const dataRequest = req.body;

  data.push(dataRequest.fruta);

  res.status(200).json({ success: true, msg: "Fruta cadastrada com sucesso!" });
});

app.delete("/frutas/:item", existFruta, (req, res) => {
  const { item } = req.params;
  const index = data.findIndex((i) => i === item);

  data.splice(index, 1);

  res.status(200).json({ success: true, msg: "Fruta excluída com sucesso!" });
});

app.put("/frutas/:item", [validateFruta, existFruta], (req, res) => {
  const { item } = req.params;
  const { fruta } = req.body;

  const index = data.findIndex((i) => i === item);

  data[index] = fruta;

  res.status(200).json({ success: true, msg: "Fruta atualizada com sucesso!", fruta });
});
