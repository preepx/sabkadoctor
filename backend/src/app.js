import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import env from './config/env.js';
import apiRoutes from './routes/index.js';
import {
  notFoundHandler,
  globalErrorHandler,
} from './middlewares/error.middleware.js';

const app = express();
app.set('trust proxy', 1);

// Security & HTTP middlewares
const allowedOrigins = env.clientUrl
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ''))) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  })
);
app.use('/api/profile', express.json({ limit: '5mb' }));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

if (env.nodeEnv === 'development') {
  app.use(morgan('dev'));
}

// Mount API routes
app.use('/api', apiRoutes);

// 404 & Global error handlers
app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
