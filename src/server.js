const express = require('express');

const app = express();
const port = 3333;

app.listen(port, () => { // eslint-disable-line no-console
    console.log(`server is running on port ${port}...`);
});

app.get('/', (req, res) => {
    res.status(200).json({success: true, msg: "Hello, i'm START NODE!"})
})