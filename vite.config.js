import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const MET_API_BASE = 'https://collectionapi.metmuseum.org/public/collection/v1'

function metApiProxy() {
  const attachProxy = (server) => {
    server.middlewares.use('/api/met', async (request, response) => {
      try {
        const requestPath = request.url || '/'
        const normalizedPath = requestPath.startsWith('/') ? requestPath : `/${requestPath}`
        const upstreamUrl = new URL(`${MET_API_BASE}${normalizedPath}`)
        const upstreamResponse = await fetch(upstreamUrl, {
          headers: {
            accept: 'application/json',
          },
        })

        const body = await upstreamResponse.text()
        const contentType = upstreamResponse.headers.get('content-type') || 'application/json; charset=utf-8'

        response.statusCode = upstreamResponse.status
        response.setHeader('Content-Type', contentType)
        response.setHeader('Cache-Control', 'no-store')
        response.end(body)
      } catch (error) {
        response.statusCode = 502
        response.setHeader('Content-Type', 'application/json; charset=utf-8')
        response.end(
          JSON.stringify({
            message: 'Unable to reach The Met Collection API.',
            details: error instanceof Error ? error.message : 'Unknown proxy error',
          }),
        )
      }
    })
  }

  return {
    name: 'met-api-proxy',
    configureServer(server) {
      attachProxy(server)
    },
    configurePreviewServer(server) {
      attachProxy(server)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), metApiProxy()],
})
