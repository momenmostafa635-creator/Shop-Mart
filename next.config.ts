import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images:{
    remotePatterns:[
      {
          protocol :"https",
          hostname :"ecommerce.routemisr.com",
          pathname :"/**"
       }
  ]
  },
  /* config options here */
  reactCompiler: true,
};

export default nextConfig;

