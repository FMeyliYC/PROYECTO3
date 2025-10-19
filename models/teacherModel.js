const mongoose=require('mongoose')
const Shema=mongoose.Schema

const teacherShema=new Shema({
    nombre:String,
    departamento:String,
    materia:String
})

const Teacher=mongoose.model('Teacher',teacherShema)
module.exports=Teacher