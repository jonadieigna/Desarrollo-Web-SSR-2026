import listUsers from './users.service.js';

// GET '/users/login' - Login de usuarios
export const login = (req, res) => {
  res.send('Login de usuario 🚧 Under construction 🚧');
};

// GET '/users/logout' - Logout de usuarios
export const logout = (req, res) => {
  res.send('Logout de usuario 🚧 Under construction 🚧');
};

// GET '/users/register' - Registro de usuarios
export const register = (req, res) => {
  res.send('Registro de usuario 🚧 Under construction 🚧');
};

// GET '/users' - Obtener todos los usuarios
export const getUsers = (req, res) => {
  const users = listUsers();
  res.json({ data: users });
};