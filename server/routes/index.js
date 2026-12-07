import homeRouter from '../modules/home/home.routes.js';
import diagRouter from '../modules/diagnostics/diagnostics.routes.js';
import usersRouter from '../modules/users/users.routes.js';
import projectsRouter from '../modules/projects/projects.routes.js';

const domainRoutes = [
  { basePath: '/', router: homeRouter },
  { basePath: '/users', router: usersRouter },
  { basePath: '/projects', router: projectsRouter },
  {
    basePath: '/',
    router: diagRouter,
    enabled: process.env.NODE_ENV !== 'production',
  },
];

function validateRouteConfig(route, index) {
  const { basePath, router, enabled } = route;

  if (typeof basePath !== 'string' || basePath.length === 0) {
    throw new TypeError(`domainRoutes[${index}].basePath debe ser un string no vacío`);
  }

  if (typeof router !== 'function') {
    throw new TypeError(`domainRoutes[${index}].router debe ser un router/middleware de Express`);
  }

  if (enabled !== undefined && typeof enabled !== 'boolean') {
    throw new TypeError(`domainRoutes[${index}].enabled debe ser boolean cuando se define`);
  }
}

export default function addRoutes(app) {
  domainRoutes.forEach((route, index) => {
    validateRouteConfig(route, index);

    const { basePath, router, enabled = true } = route;
    if (enabled) {
      app.use(basePath, router);
    }
  });
}