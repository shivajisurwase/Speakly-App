import type { Instrumentation } from 'next';

/** Every uncaught server error lands here. Send it to your monitoring service from this function. */
export const onRequestError: Instrumentation.onRequestError = (error, request, context) => {
  // Only safe fields: the error or the request headers could hold tokens.
  const { message, digest } = error as Error & { digest?: string };
  console.error('[server-error]', {
    message,
    digest,
    method: request.method,
    path: request.path.split('?')[0],
    route: context.routePath,
    type: context.routeType,
  });
};
