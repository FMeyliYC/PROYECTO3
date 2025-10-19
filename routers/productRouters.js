const express=require('express')

const routerProducts=express.Router()
const productController=require('../controllers/productController') // Importamos clase controladora

routerProducts.get('/',productController.getAllProducts) // Usuarios generales
routerProducts.get('/:id',productController.getProduct) // Usuarios especificos

routerProducts.post('/',productController.createProduct)
routerProducts.put('/:id',productController.updateProduct)
routerProducts.delete('/:id',productController.deleteProduct)


module.exports=routerProducts   