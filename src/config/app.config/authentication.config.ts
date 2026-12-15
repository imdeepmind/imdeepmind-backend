import type {AuthenticationConfig} from '@imdeepmind/ross';

import {getAllowedOrigins} from './origins.ts';

const cookieDomain = process.env.COOKIE_DOMAIN?.trim();
const isHttps = process.env.APP_BASE_URL?.startsWith('https://') ?? false;

/** Better Auth configuration using email/password and HttpOnly cookie sessions. */
export const authenticationConfig: AuthenticationConfig = {
  enabled: true,
  secret: 'env:JWT_SECRET',
  trustedOrigins: getAllowedOrigins(),
  delivery: 'cookie',
  session: {
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttps,
      ...(cookieDomain ? {domain: cookieDomain} : {}),
    },
  },
  providers: {
    emailAndPassword: {
      enabled: true,
      // Registration sends a verification OTP and blocks login until confirmed.
      requireEmailVerification: true,
    },
  },
};
