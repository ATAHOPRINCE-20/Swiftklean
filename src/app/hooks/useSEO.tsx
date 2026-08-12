import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  noIndex?: boolean;
  ogImage?: string;
  ogType?: 'website' | 'article';
}

const BASE_URL = 'https://swiftklean.com';
const DEFAULT_OG_IMAGE = 'https://res.cloudinary.com/dywusgc6j/image/upload/v1781348139/IMG_0187_iqglu8.jpg';

export function useSEO({
  title,
  description,
  canonical,
  noIndex = false,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
}: SEOProps) {
  const fullTitle = title
    ? `${title} | SwiftKlean`
    : 'SwiftKlean - Professional Cleaning & Laundry in Mbarara';

  const metaDescription =
    description ||
    'Mbarara\'s trusted cleaning experts since 2018. Professional laundry, residential cleaning, commercial cleaning, and upholstery cleaning services.';

  const canonicalUrl = canonical ? `${BASE_URL}${canonical}` : BASE_URL;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonicalUrl} />
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="SwiftKlean" />
      <meta property="og:locale" content="en_UG" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
