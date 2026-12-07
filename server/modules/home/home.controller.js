import getHomeViewModel from './home.service.js';

export const renderHome = (req, res) => {
  // Cargando el viewModel
  const viewModel = getHomeViewModel();
  // Entregando la vista
  res.render('index', viewModel);
};

export const about = (req, res) => {
  res.send('⚠️ UNDER CONSTRUCTION: GET /about ⚠️');
};