import express from 'express'; 

import data from './data.js';

const app = express();
const port = 3333;

app.listen(port, () => { //start server
    console.log(`server is running on port ${port}...`);
});

app.get('/', (req, res) => { //test route
    res.status(200).json({success: true, msg: "Hello, i'm START NODE!"});
})

app.get("/frutas", (req, res) => {
    res.status(200).json({success: true, data: data});
});

app.post('/frutas', (req, res) => {
    const data = req.body;

    data.push(data.fruta);

    res.status(200).json({success: true, msg: 'Fruta cadastrada com sucesso!'});
});