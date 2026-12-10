import type { NextConfig } from "next";

const cspReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://maps.googleapis.com https://connect.facebook.net https://widget.reviews.io https://us-assets.i.posthog.com https://1048144.extforms.netsuite.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://assets.reviews.io",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com https://assets.reviews.io",
  "connect-src 'self' https://maps.googleapis.com https://www.facebook.com https://connect.facebook.net https://*.reviews.io https://us.i.posthog.com https://us-assets.i.posthog.com https://prospectplus.com.au https://prospectplus.mailplus.com.au",
  "frame-src 'self' https://prospectplus.com.au",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Content-Security-Policy-Report-Only', value: cspReportOnly },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
      {
        source: "/ingest/decide",
        destination: "https://us.i.posthog.com/decide",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/services/express-delivery',
        destination: '/express-delivery',
        permanent: true,
      },
      {
        source: '/services/courier',
        destination: '/express-delivery',
        permanent: true,
      },
      {
        source: '/services/parcel-delivery',
        destination: '/express-delivery',
        permanent: true,
      },
      {
        source: '/services/post-office-solutions',
        destination: '/post-office-collect-lodge',
        permanent: true,
      },
      {
        source: '/services/mail-management',
        destination: '/post-office-collect-lodge',
        permanent: true,
      },
      {
        source: '/services/mailplus-api',
        destination: '/mailplus-api',
        permanent: true,
      },
      {
        source: '/services/logistics',
        destination: '/',
        permanent: true,
      },
      {
        source: '/services',
        destination: '/#services',
        permanent: true,
      },
      {
        source: '/locations/waterloo',
        destination: '/#enquire',
        permanent: true,
      },
      {
        source: '/locations/alexandria',
        destination: '/#enquire',
        permanent: true,
      },
      {
        source: '/locations',
        destination: '/#enquire',
        permanent: true,
      },
      {
        source: '/shipmate',
        destination: '/shipmate-platform',
        permanent: true,
      },
      {
        source: '/shipmate-signup',
        destination: '/shipmate-platform/signup',
        permanent: true,
      },
      {
        source: '/claim-5-free-collections',
        destination: '/5-free-collections/claim',
        permanent: true,
      },
      {
        source: '/surcharge',
        destination: '/surcharges',
        permanent: true,
      },
      {
        source: '/post-office-solutions',
        destination: '/post-office-collect-lodge',
        permanent: true,
      },
      {
        source: '/tracking',
        destination: 'https://track.mailplus.com.au/',
        permanent: true,
      },
      {
        source: '/terms-conditions',
        destination: '/terms',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/',
        permanent: true,
      },
      {
        source: '/logistics',
        destination: '/',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
