const express = require('express');

const app = express();
const port = 3333;

app.listen(port, () => { //start server
    console.log(`server is running on port ${port}...`);
});

app.get('/', (req, res) => { //test route
    res.status(200).json({success: true, msg: "Hello, i'm START NODE!"});
})

app.get("/frutas", (req, res) => {
    res.status(200).json({success: true, data: ['banana', 'morango', 'perâ']});
});