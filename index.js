const express = require('express');
const apiRouter = require('./server');
const app = express();
const port = 3000

app.get('/',(req, res)=>{
    res.send('Hola mundo desde mi ruta raíz')
});
app.listen(port,(res, req)=>{
    console.log(`Escuchando en el puerto ${port} `)
})
apiRouter(app)
//req es la request, la petición
//res respuesta a la petición (response)


