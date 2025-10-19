const User=require('../models/userModel')

class UserService{
    constructor(){}

    async getAll(){
        const users=await User.find({})
        return users
    }

    async filterById(id){
        const users= await User.findOne({_id:id})
        return users
    }

    async create(data){
        const user=new User(data)
        return await user.save()
    }

    async delete(id){
       return await User.findByIdAndDelete(id)
    }

}

module.exports=UserService