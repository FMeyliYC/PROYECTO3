const mongoose=require('mongoose')
const Shema=mongoose.Schema

const productShema=new Shema({
    nombreProducto:String,
    descripcion:String,
    cantidad:Number,
    estado:String
})

const Product=mongoose.model('Product',productShema)
module.exports=Product