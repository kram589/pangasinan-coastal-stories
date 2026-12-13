
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  basePath: "/pangasinan-coastal-stories",
  assetPrefix: "/pangasinan-coastal-stories/",
};

export default nextConfig;
