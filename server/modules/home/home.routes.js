// Importando modulos de express
import express from 'express';

// Importando las acciones que quiero enrutar
import { renderHome, about } from './home.controller.js';

// Creando un enrutador de express
const homeRouter = express.Router();

// Enrutando Action Methods del controlador Home

// GET '/'
homeRouter.get(['/', '/home', '/index'], renderHome);

// GET '/about' - Muestra la página de información
homeRouter.get('/about', about);

export default homeRouter;