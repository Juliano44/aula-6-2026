//const express=require ("express")
import express from "express" //igual o python e java (metodo ESG)
const app = express()
const PORTA = 5000
app.use(express.json())

let listarAlunos = [
    { id: 1, nome: "juliano" },
    { id: 2, nome: "bruna" },
    { id: 3, nome: "lays" }
]
app.get("/", (req, res) => { // end point, primeira rota "/"
    res.status(200).json({
        msg: "Bom dia!"
    })
})

app.get("/alunos", (req, res) => {
    res.status(200).json(listarAlunos)
})

//localizar alunos
app.get("/alunos/:codigo", (req, res) => {
    const idparametro = Number(req.params.codigo) //Texto string, Number, Boo
    const aluno = listarAlunos.find(a => a.id === idparametro)
    if (!aluno) { //se for diferente de verdadeiro ele retornara com erro 404
        return res.status(404).json({ msg: "aluno não encontrado" })
    }
    res.status(200).json(aluno)
})

// alterar aluno
app.put("/alunos/:codigo", (req, res) => {
    const idparametro = req.params.codigo ? Number(req, params.codigo) : 0
    // console.log("parametro:", req.params)
    const indicealuno = listarAlunos.findIndex(a => a.id === idparametro) //localiza o indice
    const { nome } = req.body
    //console.log(req) debungando o codigo
    if (!indicealuno === -1) {
        return res.status(404).json({ msg: "aluno não encontrado" })
    }

    if (!nome) {
        return res.status(400).json({ msg: "digitar o nome é obrigatorio!" })
    }

    listarAlunos[indicealuno] = { id: idparametro, nome }

    res.status(200).json({ msg: "Alteração Feita com Sucesso", indices: indicealuno })
})

app.put("/alunos/:codigo", (req, res) => {
    const idparametro = req.params.codigo ? Number(req.params.codigo) : 0
    console.log("parametro:", req.params)
    if (idparametro === 0) {
        return res.status(400).json({ msg: "gentileza digitar o nome" })
    }
})

app.delete("/alunos/", (req, res) => {
    const idparametro = Number(req.params.codigo)
    const aluno = listarAlunos.findIndex(a => a.id === idparametro)
    console.log(aluno)
    if (aluno === -1) {
        return res.status(404).json({ msg: "aluno removido com sucesso!" })
    }

    listarAlunos.splice(aluno, 1)
    return res.status(200).json({ msg: "Gentileza digitar o id!" })
})

app.post("/alunos", (req, res) => {
    console.log(req.body)
    const { nome } = req.body
    if (!nome) {
        return res.status(400), json({ msg: "Por gentileza digite o nome!" })
    }
    const id = listarAlunos.length > 0 ? listarAlunos[listarAlunos.length - 1].id + 1 : 1
    const aluno = { id, nome }
    listarAlunos.push(aluno)
    res.status(200).json({ msg: "Aluno cadastrado com sucesso!" })
})

//starta o servidor

app.listen(PORTA, () => {  // http://localhost:5000
    console.log(`Servidor rodando em http://localhost:5000`)
}) //retorno void ou vazio