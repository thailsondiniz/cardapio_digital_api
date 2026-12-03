import app from './app.js'

const PORT = 3000;

app.listen(PORT, ()=>{
    console.log(`Servidor rodando com sucesso!`)
    console.log(`URL: http://localhost:${PORT}`)
})