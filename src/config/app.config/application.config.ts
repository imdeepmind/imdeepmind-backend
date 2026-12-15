import type {AppConfigInput} from '@imdeepmind/ross';

import {getAllowedOrigins} from './origins.ts';

/** Application metadata, logging, and health check settings. */
export const applicationConfig: NonNullable<AppConfigInput['application']> = {
  name: 'imdeepmind-backend',
  baseURL: 'env:APP_BASE_URL',
  logLevel: 'info',
  healthCheck: {
    enabled: true,
    path: '/health',
  },
  cors: {
    enabled: true,
    origins: getAllowedOrigins(),
    credentials: true,
  },
};
