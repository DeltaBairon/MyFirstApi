const productRouter =require('../routes/products')
const usersRouter =require('../routes/users')

function apiRouter(app){
    app.use('/products', productRouter)
    app.use('/users', usersRouter)
}

module.exports =  apiRouter;