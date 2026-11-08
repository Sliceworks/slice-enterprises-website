import { fileURLToPath } from 'node:url'
const basePath = process.env.GOALJAR_BASE_PATH || ''
/** @type {import('next').NextConfig} */
const nextConfig = {
 basePath,
 output: process.env.GOALJAR_STATIC === '1' ? 'export' : undefined,
 trailingSlash: true,
 env: { NEXT_PUBLIC_BASE_PATH: basePath },
 turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
 images: { unoptimized: true },
}
export default nextConfig
