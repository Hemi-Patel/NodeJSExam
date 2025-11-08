const express = require('express');
const { RegisterUser, LoginUser } = require('../Controller/authCtrl');
const verifyToken = require('../Middleware/verifyToken');


const routes = express.Router();

routes.post('/register',RegisterUser);
routes.post('/login', verifyToken, LoginUser);

routes.use('/admin',verifyToken,require('../Routes/admin.routes'))
routes.use('/Recipes',verifyToken,require('../Routes/admin.routes'))
routes.use('/user',verifyToken,require('../Routes/user.routes'))

module.exports = routes;
