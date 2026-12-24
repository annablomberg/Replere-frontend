import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    rules: {
      "icon-*.svg": {
        as: "*.js",
        loaders: [
          {
            loader: "@svgr/webpack",
            options: {
              icon: true,
              svgoConfig: {
                plugins: [{ name: "convertColors", params: { currentColor: true } }],
              },
              svgProps: {
                role: "img",
                "aria-hidden": '{props["aria-label"] || props["aria-labelledby"] ? undefined : true}',
              },
            },
          },
        ],
      },
    },
  },
};

export default nextConfig;
