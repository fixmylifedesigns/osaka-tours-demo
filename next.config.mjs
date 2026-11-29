/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build the site as plain static files (in the "out" folder) for Netlify.
  output: "export",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
