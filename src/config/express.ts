import cors from 'cors';
import express, { Express } from 'express';
import routes from '../app/routes';
import { errorHandler } from '../middlewares/errorHandler';
import { loggerMiddleware } from '../middlewares/loggerMiddleware';

export const createApp = (): Express => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use(loggerMiddleware);

  // All Routes
  app.use('/api', routes);

  // Handle Error
  app.use(errorHandler);

  return app;
};
