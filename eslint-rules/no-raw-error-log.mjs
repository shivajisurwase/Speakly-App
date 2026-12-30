/**
 * Reports a caught error passed to console.* or _log. An AxiosError carries the bearer token (config.headers) and the
 * request body (config.data), so a failed request must be logged with logApiError from '@/lib/utils' instead.
 *
 * Each argument's whole expression is searched — err.config.headers, err.response?.config, JSON.stringify(error),
 * String(err), err as any, ...[err], error ?? 'x', `${err}`, { error } — skipping only what can't be the caught error:
 * callbacks (items.map((err) => err.id)), object keys ({ error: 'text' }), property names (x.status), names of called
 * functions (formatError(code)) and types.
 */

// Error-like names, with an optional _/$ prefix and digit suffix: e, ex, err, error, exception, reason (err2, _error),
// or camelCase ending in Error/Err/Exception (apiError, fetchErr) — but not flags such as isError or hasError.
const ERROR_NAME =
  /^[_$]*(?:(?:e|ex|err|error|exception|reason)|(?!(?:is|has|show|should|can|with)[A-Z])[a-z][A-Za-z0-9]*(?:Error|Err|Exception))\d*$/;
// Properties that hold an error: result.error, settled.reason.
const ERROR_PROPERTY = /^(?:error|reason)$/;

const SKIPPED_KEYS = new Set(['parent', 'loc', 'range', 'typeAnnotation', 'typeArguments', 'typeParameters', 'returnType']);
const FUNCTIONS = new Set(['ArrowFunctionExpression', 'FunctionExpression', 'ClassExpression']);

/** The first node in `node` that holds a caught error, or null. */
function findError(node) {
  if (!node || typeof node.type !== 'string' || FUNCTIONS.has(node.type)) return null;
  switch (node.type) {
    case 'Identifier':
      return ERROR_NAME.test(node.name) ? node : null;
    case 'MemberExpression':
      if (!node.computed && node.property.type === 'Identifier' && ERROR_PROPERTY.test(node.property.name)) return node;
      return findError(node.object) ?? (node.computed ? findError(node.property) : null);
    case 'Property':
      return findError(node.value) ?? (node.computed ? findError(node.key) : null);
    case 'CallExpression':
    case 'NewExpression': {
      // The function's name isn't logged (formatError(code), getError()), but the object a method is called on is
      // (err.toString(), error.message.trim()).
      const { callee } = node;
      const viaCallee =
        callee.type === 'MemberExpression'
          ? findError(callee.object) ?? (callee.computed ? findError(callee.property) : null)
          : callee.type === 'Identifier'
            ? null
            : findError(callee);
      return viaCallee ?? node.arguments.reduce((found, arg) => found ?? findError(arg), null);
    }
    default:
      for (const [key, value] of Object.entries(node)) {
        if (SKIPPED_KEYS.has(key)) continue;
        for (const child of Array.isArray(value) ? value : [value]) {
          const found = child && typeof child === 'object' ? findError(child) : null;
          if (found) return found;
        }
      }
      return null;
  }
}

const isLogger = (callee) =>
  (callee.type === 'MemberExpression' && callee.object.type === 'Identifier' && callee.object.name === 'console') ||
  (callee.type === 'Identifier' && callee.name === '_log');

const rule = {
  meta: {
    type: 'problem',
    docs: { description: 'Disallow passing a caught error to console.* or _log; use logApiError.' },
    messages: {
      rawError:
        "Don't pass a caught error to {{logger}}; use logApiError from '@/lib/utils' so tokens and request bodies aren't logged.",
    },
    schema: [],
  },
  create(context) {
    return {
      CallExpression(node) {
        if (!isLogger(node.callee)) return;
        const logger = node.callee.type === 'Identifier' ? '_log' : 'console';
        for (const arg of node.arguments) {
          const found = findError(arg);
          if (found) context.report({ node: found, messageId: 'rawError', data: { logger } });
        }
      },
    };
  },
};

export default rule;
