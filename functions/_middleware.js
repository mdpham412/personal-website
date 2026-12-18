export async function onRequest(context) {
  const response = await context.next();
  const headers = new Headers(response.headers);

  const pathname = new URL(context.request.url).pathname;
  headers.set(
    'Cross-Origin-Resource-Policy',
    pathname === '/og.png' ? 'cross-origin' : 'same-origin'
  );
  headers.set('Cross-Origin-Opener-Policy', 'same-origin');
  headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
  headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()'
  );

  const contentType = headers.get('content-type') || '';
  // Next.js exports navigation payloads next to the HTML pages.
  if (response.ok && pathname !== '/robots.txt'
      && /^\/(?:blog\/)?[a-z0-9-]+\.txt$/i.test(pathname)
      && contentType.startsWith('text/plain')) {
    headers.set('X-Robots-Tag', 'noindex');
  }
  if (!contentType.includes('text/html')) {
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  const nonce = btoa(String.fromCharCode(...bytes));

  const csp = [
    "default-src 'none'",
    `script-src 'self' 'nonce-${nonce}'`,
    "style-src 'self'",
    "font-src 'self'",
    "media-src 'self'",
    "connect-src 'self'",
    "img-src 'self' https: data: blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'self'",
    "form-action 'self'",
    'upgrade-insecure-requests',
  ].join('; ');

  headers.set('Content-Security-Policy', csp);

  return new HTMLRewriter()
    .on('script', {
      element(el) {
        el.setAttribute('nonce', nonce);
      },
    })
    .transform(
      new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      })
    );
}
