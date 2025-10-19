const mongoose=require('mongoose')
const Schema=mongoose.Schema

const UserAuthShema=new Schema({
    email:String,
    password:String,
    rol:String

})

const UserAuth=mongoose.model('UserAuth',UserAuthShema)
module.exports=UserAuth