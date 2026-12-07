/** Next.js metadata route generating robots.txt directives. */
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://reginaldalfret.tech/sitemap.xml",
  };
}
