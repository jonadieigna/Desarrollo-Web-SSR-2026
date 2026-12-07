import { engine } from 'express-handlebars';
import path from 'node:path';
import { viteAssets } from './vite.js';

export default function configureHandlebars(app) {
  app.engine(
    '.hbs',
    engine({
      extname: '.hbs',
      defaultLayout: 'main',
      layoutsDir: path.join(path.resolve(), 'server/views/layouts'),
      partialsDir: path.join(path.resolve(), 'server/views/partials'),
      helpers: {
        viteAssets,
      },
    }),
  );
  app.set('view engine', '.hbs');
  app.set('views', path.join(path.resolve(), 'server/views'));
}