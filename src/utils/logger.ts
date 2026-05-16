import pino from 'pino';

const isProd = process.env.NODE_ENV === 'production';

export const logger = pino({
  level: isProd ? 'info' : 'debug',
  transport: isProd
    ? {
        // For file-based logging
        target: 'pino/file',
        options: {
          destination: './logs/app.log',
        },
      }
    : {
        // For pretty printing in dev
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'HH:MM:ss',
        },
      },
});
