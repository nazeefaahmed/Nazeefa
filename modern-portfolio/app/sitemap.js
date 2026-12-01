// Only the homepage was listed, so /about and /resume were invisible to search
// engines even though they are the two pages a recruiter is most likely to
// land on from a name search.
export default function sitemap() {
  const base = 'https://nazeefaahmed.com';
  const lastModified = new Date().toISOString();

  return [
    { url: base, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/about`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/resume`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
