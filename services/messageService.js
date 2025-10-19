const Message=require('../models/messageModel')

class MessageService{
    constructor(){}

    async getAll(){
        const messages=await Message.find({})
        return messages
    }

    /*async filterById(id){
        const messages= await Message.findOne({_id:id})
        return messages
    }*/

    async create(msg){
        const message=new Message(msg)
        return await message.save()
    }

   /* async delete(id){
       return await Message.findByIdAndDelete(id)
    }*/

}

module.exports=MessageService