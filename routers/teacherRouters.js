const express=require('express')

const routerTeachers=express.Router()
const teacherController=require('../controllers/teacherController') // Importamos clase controladora

routerTeachers.get('/',teacherController.getAllTeachers) // Usuarios generales
routerTeachers.get('/:id',teacherController.getTeacher) // Usuarios especificos

routerTeachers.post('/',teacherController.createTeacher)
routerTeachers.put('/:id',teacherController.updateTeacher)
routerTeachers.delete('/:id',teacherController.deleteTeacher)

module.exports = routerTeachers;

