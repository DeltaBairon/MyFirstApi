const express = require('express')
const faker= require('faker');
const router = express.Router() 

router.get('/', (req,res)=>{
    const products = []
    const {size} = req.query
    const limit = size || 5
    for (let index =0;index <limit; index++){
        products.push(
            {
                id: index+1,
                name:faker.commerce.productName(),
                price:parseInt(faker.commerce.price(),10),
                image:faker.image.imageUrl()

            })
    }
    res.json(products)
});

router.get('/:id',(req, res)=>{
    const {id} = req.params
    res.json({
        'id': id,
        'name': 'Teclado',
        'Price': 2000,
        'Category' :'Technology'
    })
});

module.exports=router;