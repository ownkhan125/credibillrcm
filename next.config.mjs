/*
  Next.js config: security headers for every page.
  A new outside service (script, iframe, API) must be added to the
  Content Security Policy below, with a comment saying why.
*/
const isDev = process.env.NODE_ENV !== "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  // Next.js adds small inline scripts; the dev server also needs eval.
  // GoHighLevel: form_embed.js sizes the booking calendar iframe to its content.
  `script-src 'self' 'unsafe-inline' https://link.msgsndr.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  // Fonts are self-hosted by next/font, so no outside font service is needed.
  "font-src 'self'",
  "img-src 'self' data: blob:",
  "connect-src 'self'",
  // Founder video on the home page: privacy-enhanced YouTube player, loaded only on click.
  // GoHighLevel (LeadConnector) booking calendar in the "Book a 15-minute call" popup.
  "frame-src https://www.youtube-nocookie.com https://api.leadconnectorhq.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  images: {
    // YouTube video thumbnails (poster of <VideoEmbed />), optimized by next/image.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
