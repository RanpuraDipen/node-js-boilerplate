import { createApp } from './config/express';
import { logger } from './utils/logger';

export const startServer = (): void => {
  const app = createApp();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    logger.info(`Server running on http://localhost:${PORT}`);
  });
};
