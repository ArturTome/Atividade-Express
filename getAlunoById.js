const express = require('express');
const app = express();

const estudantes = [
    {id:1, nome:'Artur Tomé', idade: 16},
    {id:2, nome:'Steve', idade: 17},
    {id:3, nome:'Junior', idade: 18},
    {id:4, nome:'José', idade: 15},
    {id:5, nome:'Matheus', idade: 14},
    {id:6, nome:'Juliana', idade: 19},
    {id:7, nome:'Sthepan', idade: 16},
    {id:8, nome:'Luana',idade: 18},
];

app.get('/estudante/:id',(req,res) => {
    let id = req.params.id;
    let estudante = estudantes[id -1];
    let idade = req.params.idade

    if (estudante){
        res.send('Nome: ' + estudante.nome + ', Idade: ' + estudante.idade);
    }
    else {
        res.send('Estudante Não está no sistema')
    }

    
})

app.listen(3000, () => {
    console.log('Servidor em execução...')
});