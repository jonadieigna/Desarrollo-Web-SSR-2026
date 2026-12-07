import express from 'express';
import { getUsers, login, logout, register } from './users.controller.js';

const usersRouter = express.Router();

// GET '/users/login' - Ruta para el login de usuarios
usersRouter.get('/login', login);

// GET '/users/logout' - Ruta para el logout de usuarios
usersRouter.get('/logout', logout);

// GET '/users/register' - Ruta para el registro de usuarios
usersRouter.get('/register', register);

// GET '/users' - Ruta para obtener todos los usuarios
usersRouter.get('/', getUsers);

export default usersRouter;