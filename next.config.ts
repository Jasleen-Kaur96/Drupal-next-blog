const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "drupal-demo.ddev.site",
      },
    ],
    dangerouslyAllowLocalIP: true,
  },
}

module.exports = nextConfig