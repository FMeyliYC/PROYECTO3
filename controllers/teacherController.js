const TeacherService = require('../services/TeacherService.js');
const teacherService = new TeacherService();


exports.getAllTeachers=async(req,res)=>{
    const teachers= await teacherService.getAll()
    res.status(200).json(teachers)
}

exports.getTeacher=async(req,res)=>{
    const id= req.params.id
    const teacher= await teacherService.filterById(id)
    if (!teacher) {
        return res.status(400).json({"message":"Teacher no encontrado"})
    }
    res.status(200).json(teacher)

}

exports.createTeacher=async(req,res)=>{
    try {
         let data=req.body
        await teacherService.create(data)
        res.status(201).send('Teacher registrado')
    } catch (error) {
        res.status(500).json({"error":error.message})
    }

}

exports.updateTeacher=async(req,res)=>{
    let data=req.body
    const id=req.params.id
    const teacher =await teacherService.filterById(id)
    if (!teacher) {
        return res.status(400).json({"message":"Teacher no encontrado"})
    }
    await teacherService.update(id,data)
    res.status(200).send("Se modifico el producto correctamente")
}

exports.deleteTeacher=async(req,res)=>{
    const id=req.params.id
    const teacher=await teacherService.filterById(id)
    if (!teacher) {
        return res.status(400).json({"message":"Teacher no encontrado"})
    }
    await teacherService.delete(id)
    res.status(200).send("Se elimino el producto correctamente")
}