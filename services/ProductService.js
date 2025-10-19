const Product = require('../models/productModel')

class ProductService{
    constructor(){}

    async getAll(){
        const products=await Product.find({})
        return products
    }

    async filterById(id){
        const products= await Product.findOne({_id:id})
        return products
    }

    async create(data){
        const products=new Product(data)
        return await products.save()
    }

    async delete(id){
       return await Product.findByIdAndDelete(id)
    }

}

module.exports=ProductService

