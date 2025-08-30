const express = require('express');
const app = express();
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*'); // Permite cualquier origen
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
});
app.listen(3000, () => console.log('Servidor en ejecución'));
app.get("/", (request, response) => {
    response.send("<h1>Educación IT (GET)</h1>")
})
app.post("/", (request, response) => {
    response.send("<h1>Educación IT (POST)</h1>")
})