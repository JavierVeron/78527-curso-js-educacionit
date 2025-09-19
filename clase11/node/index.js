// run with `node server.mjs`
import express from "express"
import fs from "fs"

const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send("<h1 style='color:white; background-color:blue; padding:20px;'>Educación IT</h1>")
})

app.get('/productos', (req, res) => {
    const productos = [
        {id:1, nombre:"Coca Cola", precio:3500}, 
        {id:2, nombre:"Pepsi", precio:3300},
        {id:3, nombre:"Mananos", precio:2500}
    ];
    fs.writeFileSync("productos.json", JSON.stringify(productos)); // Guardar en un archivo "productos.json"
    
    res.send(productos);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
