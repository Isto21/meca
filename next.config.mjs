/** @type {import('next').NextConfig} */
const repoName = "meca"

const nextConfig = {
  output: "export",
  // trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // basePath: process.env.NODE_ENV === "production" ? `/${repoName}` : "",
  // assetPrefix: process.env.NODE_ENV === "production" ? `/${repoName}/` : "",
}

export default nextConfig