const express = require('express');
const router = express.Router();
const userController = require('../controller/usersController');

router.get('/getUsers', userController.getUsers);
router.post('/createUsers', userController.createUser);
router.get('/getUsersbyId/:id', userController.getUserById);
router.patch('/updateUsersbyId/:id', userController.updateUserById);
router.delete('/deleteById/:id', userController.deleteUserById);

module.exports = router;