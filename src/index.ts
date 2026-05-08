import express from "express"

const app = express();

app.get("/", (req, res) => {
    res.send("Bem-Vindo ao AccessHub-API. Uma api para conexão com sistemas de Iot.");
})

app.listen(3000, () => {
    console.log("Servidor ativo na porta: 3000")
})