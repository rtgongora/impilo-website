import { Helmet } from "react-helmet-async";

/**
 * Comprehensive SEO Component
 * Provides structured data (JSON-LD) and meta tags for better SEO
 */
const SEO = ({
  title,
  description,
  keywords,
  canonical,
  ogImage = "https://impilo.mohcc.gov.zw/logo.png",
  ogType = "website",
  structuredData,
  noindex = false,
}) => {
  const siteUrl = "https://impilo.mohcc.gov.zw";
  const fullCanonical = canonical ? `${siteUrl}${canonical}` : siteUrl;
  const fullOgImage = ogImage.startsWith("http") ? ogImage : `${siteUrl}${ogImage}`;

  // Default structured data for Organization
  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Impilo Healthcare Ecosystem",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description: "Comprehensive healthcare ecosystem of integrated applications for Zimbabwe's healthcare system",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kaguvi Building, 4th Floor, Central Avenue",
      addressLocality: "Harare",
      addressCountry: "ZW",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+263-4-798555",
      contactType: "Customer Service",
      email: "pr@mohcc.gov.zw",
    },
    sameAs: [],
  };

  // Handle structured data - can be single object or array
  const structuredDataArray = structuredData
    ? Array.isArray(structuredData)
      ? structuredData
      : [structuredData]
    : [defaultStructuredData];

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      {!noindex && <meta name="robots" content="index, follow" />}
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullCanonical} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={fullOgImage} />
      <meta property="og:site_name" content="Impilo Healthcare Ecosystem" />
      <meta property="og:locale" content="en_US" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullCanonical} />
      <meta name="twitter:title" content={title} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={fullOgImage} />
      
      {/* Additional SEO Meta Tags */}
      <meta name="author" content="Ministry of Health and Child Care (MoHCC), Zimbabwe" />
      <meta name="language" content="English" />
      <meta name="geo.region" content="ZW" />
      <meta name="geo.placename" content="Zimbabwe" />
      <meta name="organization" content="Ministry of Health and Child Care, Zimbabwe" />
      <meta name="theme-color" content="#16a34a" />
      
      {/* Structured Data (JSON-LD) - Multiple scripts for multiple schemas */}
      {structuredDataArray.map((data, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;

