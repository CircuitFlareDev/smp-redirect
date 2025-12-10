addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  const url = new URL(request.url)

  // Redirect only /smp
  if (url.pathname === '/smp') {
    return Response.redirect('https://circuitflaredev.github.io/WebSite-SMP/', 301)
  }

  // If not /smp, continue to your site normally
  return fetch(request)
}
