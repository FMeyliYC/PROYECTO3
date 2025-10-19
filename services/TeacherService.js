const Teacher = require('../models/teacherModel')

class TeacherService{
    constructor(){}

    async getAll(){
        const teachers=await Teacher.find({})
        return teachers
    }

    async filterById(id){
        const teachers= await Teacher.findOne({_id:id})
        return teachers
    }

    async create(data){
        const teachers=new Teacher(data)
        return await teachers.save()
    }

    async delete(id){
       return await Teacher.findByIdAndDelete(id)
    }

}

module.exports=TeacherService

