// The admin panel and its API were previously crawlable. Nothing there is
// secret to a logged-out visitor, but a login form has no business appearing
// in a search for her name.
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/admin/', '/api/'],
    },
    sitemap: 'https://nazeefaahmed.com/sitemap.xml',
  };
}
