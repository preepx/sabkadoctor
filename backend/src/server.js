import env from './config/env.js';
import { connectDatabase } from './config/db.js';
import app from './app.js';

async function bootstrap() {
  try {
    await connectDatabase();

    const server = app.listen(env.port, () => {
      console.log(`[Server] Sabka Doctor backend listening on http://localhost:${env.port}`);
    });

    const shutdown = (signal) => {
      console.log(`[Server] Received ${signal}. Shutting down gracefully...`);
      server.close(() => process.exit(0));
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));

    process.on('unhandledRejection', (reason) => {
      console.error('[Unhandled Rejection]', reason);
    });

    process.on('uncaughtException', (error) => {
      console.error('[Uncaught Exception]', error);
      server.close(() => process.exit(1));
    });
  } catch (error) {
    console.error('[Server] Startup failed:', error.message);
    process.exit(1);
  }
}

bootstrap();
