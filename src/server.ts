import type {AppConfigInput} from '@imdeepmind/ross';
import {createServer} from '@imdeepmind/ross';

import type {ServerConfig} from './config/server.config.ts';

/** The running Fastify instance returned by `createServer`. */
export type Server = Awaited<ReturnType<typeof createServer>>['app'];

/**
 * Resolves the configuration and starts the HTTP server.
 *
 * Database migrations are a separate step (see `migrate.ts`).
 *
 * Kept separate from `main.ts` so it can be reused by tests or scripts that
 * need a running server without going through the process entry point.
 */
export async function startServer(
  config: AppConfigInput,
  serverConfig: ServerConfig,
): Promise<Server> {
  const {app} = await createServer(config);

  await app.listen({
    host: serverConfig.host,
    port: serverConfig.port,
  });

  return app;
}
