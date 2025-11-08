
const express=require('express');
const {DeleteUser, EditUser, ViewUser } = require('../Controller/adminCtrl');
const verifyRole=require('../Middleware/verifyRole');
const { AddRecipe, DeleteRecipe, EditRecipe, ViewRecipe } = require('../Controller/recipeCtrl');
const routes=express.Router();


routes.delete('/deleteUser/:id',verifyRole('Admin'),DeleteUser);
routes.put('/editUser/:id',verifyRole('Admin'),EditUser);
routes.get('/viewUser',verifyRole('Admin'),ViewUser);


routes.post('/addRecipes',verifyRole('Admin'),AddRecipe);
routes.delete('/deleteRecipes/:id',verifyRole('Admin'),DeleteRecipe)
routes.put('/editRecipes/:id',verifyRole('Admin'),EditRecipe)
routes.get('/viewRecipes',verifyRole('Admin'),ViewRecipe)



module.exports=routes;
