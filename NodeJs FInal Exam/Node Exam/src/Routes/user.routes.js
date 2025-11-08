const express=require('express');
const verifyRole = require('../Middleware/verifyRole');
const { ViewRecipes } = require('../Controller/userCtrl');
const { AddComments, EditComments, DeleteComments } = require('../Controller/commentCtrl');
const routes=express.Router();


routes.get('/viewRecipes',verifyRole('User'),ViewRecipes);

routes.post('/addComments',verifyRole('User'),AddComments);
routes.delete('/deleteComments/:id',verifyRole('User'),DeleteComments)
routes.put('/editComments/:id',verifyRole('User'),EditComments)

module.exports=routes;