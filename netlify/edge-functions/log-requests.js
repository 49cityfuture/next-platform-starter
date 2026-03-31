export default async (req, context) => {
  const url = new URL(req.url)

  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    method: req.method,
    path: url.pathname,
    search: url.search,
    ip: context.ip,
    country: context.geo?.country?.code,
    city: context.geo?.city,
    userAgent: req.headers.get('user-agent'),
    referer: req.headers.get('referer'),
    requestId: context.requestId,
  }))
}

export const config = {
  path: '/*',
  excludedPath: ['/favicon.ico', '/_next/static/*'],
}
