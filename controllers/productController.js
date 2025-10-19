const ProductService = require('../services/ProductService');
const productService = new ProductService();


exports.getAllProducts=async(req,res)=>{
    const products= await productService.getAll()
    res.status(200).json(products)
}

exports.getProduct=async(req,res)=>{
    const id= req.params.id
    const product= await productService.filterById(id)
    if (!product) {
        return res.status(400).json({"message":"Producto no encontrado"})
    }
    res.status(200).json(product)

}

exports.createProduct=async(req,res)=>{
    try {
         let data=req.body
        await productService.create(data)
        res.status(201).send('Producto registrado')
    } catch (error) {
        res.status(500).json({"error":error.message})
    }

}

exports.updateProduct=async(req,res)=>{
    let data=req.body
    const id=req.params.id
    const product =await productService.filterById(id)
    if (!product) {
        return res.status(400).json({"message":"Producto no encontrado"})
    }
    await productService.update(id,data)
    res.status(200).send("Se modifico el producto correctamente")
}

exports.deleteProduct=async(req,res)=>{
    const id=req.params.id
    const product=await productService.filterById(id)
    if (!product) {
        return res.status(400).json({"message":"Producto no encontrado"})
    }
    await productService.delete(id)
    res.status(200).send("Se elimino el producto correctamente")
}